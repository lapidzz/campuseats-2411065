
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  writeBatch,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore'

import { db } from '../firebase.js'

const list = (s) =>
  s.docs.map((d) => ({
    id: d.id,
    ...d.data()
  }))

// Display approved vendors
export function subscribeToVendors(onData, onError) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', true)
  )

  return onSnapshot(
    q,
    (s) => onData(list(s)),
    onError
  )
}

// Subscribe to an individual vendor
export function subscribeToVendor(
  vendorId,
  onData,
  onError
) {
  return onSnapshot(
    doc(db, 'vendors', vendorId),
    (snap) =>
      onData(
        snap.exists()
          ? { id: snap.id, ...snap.data() }
          : null
      ),
    onError
  )
}

// Subscribe to a vendor's menu
export function subscribeToMenu(
  vendorId,
  onData,
  onError
) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data()
        }))
      ),
    onError
  )
}

// Find the shop owned by the current user
export function subscribeToMyVendor(
  uid,
  onData,
  onError
) {
  const q = query(
    collection(db, 'vendors'),
    where('ownerUid', '==', uid)
  )

  return onSnapshot(
    q,
    (s) => onData(list(s)[0] ?? null),
    onError
  )
}

// Get applications waiting for approval
export function subscribeToPendingVendors(
  onData,
  onError
) {
  const q = query(
    collection(db, 'vendors'),
    where('approved', '==', false)
  )

  return onSnapshot(
    q,
    (s) => onData(list(s)),
    onError
  )
}

// Student applies to become a vendor
export function applyAsVendor(
  user,
  { name, location, openHours }
) {
  return addDoc(collection(db, 'vendors'), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp()
  })
}

// Admin approves vendor application
export async function approveVendor(vendor) {
  const batch = writeBatch(db)

  batch.update(
    doc(db, 'vendors', vendor.id),
    { approved: true }
  )

  batch.update(
    doc(db, 'users', vendor.ownerUid),
    { role: 'vendor' }
  )

  await batch.commit()
}

// Change shop opening status
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(
    doc(db, 'vendors', vendorId),
    { isOpen }
  )

// Add a new menu item
export async function addMenuItem(vendorId, item) {
  const ref = doc(
    collection(db, 'vendors', vendorId, 'menu')
  )

  await setDoc(ref, {
    ...item,
    photoUrl: item.photoUrl || null,
    available: true,
    special: item.special ?? false,
    specialEndsAt: item.specialEndsAt ?? null
  })
}

// Change menu item availability
export const setItemAvailable = (
  vendorId,
  itemId,
  available
) =>
  updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    { available }
  )

// Delete a menu item
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId)
  )

// Week 7 B6 - Daily Special with Countdown
export async function setDailySpecial(
  vendorId,
  itemId,
  special,
  endTime
) {
  let specialEndsAt = null

  if (special) {
    if (!endTime) {
      throw new Error('Please select an end time.')
    }

    if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(endTime)) {
      throw new Error('Please enter a valid end time.')
    }

    const [hours, minutes] =
      endTime.split(':').map(Number)

    const endDate = new Date()

    endDate.setHours(hours, minutes, 0, 0)

    if (endDate.getTime() <= Date.now()) {
      throw new Error(
        'End time must be in the future.'
      )
    }

    specialEndsAt = Timestamp.fromDate(endDate)
  }

  return updateDoc(
    doc(db, 'vendors', vendorId, 'menu', itemId),
    {
      special,
      specialEndsAt
    }
  )
}

// Seed demo data
export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {

    batch.set(doc(db, 'vendors', id), {
      ...vendor,
      approved: true,
      ownerUid: null
    })

    for (const { id: itemId, ...item } of menu) {
      const menuItem = { ...item }

      // Preserve daily special countdown
      if (
        menuItem.special &&
        menuItem.specialEndTime &&
        !menuItem.specialEndsAt
      ) {
        const [hours, minutes] =
          menuItem.specialEndTime
            .split(':')
            .map(Number)

        const endDate = new Date()

        endDate.setHours(hours, minutes, 0, 0)

        menuItem.specialEndsAt =
          Timestamp.fromDate(endDate)

        delete menuItem.specialEndTime
      }

      batch.set(
        doc(db, 'vendors', id, 'menu', itemId),
        menuItem
      )
    }
  }

  await batch.commit()
}
