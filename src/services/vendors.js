import {
  collection,
  doc,
  onSnapshot,
  writeBatch,
  Timestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'

export function subscribeToVendors(onData, onError) {
  return onSnapshot(
    collection(db, 'vendors'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
        }))
      ),
    onError
  )
}

export function subscribeToVendor(vendorId, onData, onError) {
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

// TODO 1 FIXED
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, 'vendors', vendorId, 'menu'),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        }))
      ),
    onError
  )
}

export async function seedDemoData(vendors) {
  const batch = writeBatch(db)

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, 'vendors', id), vendor)

    for (const { id: itemId, ...item } of menu) {
      const menuItem = { ...item }

      if (
        menuItem.special &&
        menuItem.specialEndTime &&
        !menuItem.specialEndsAt
      ) {
        const [hours, minutes] =
          menuItem.specialEndTime.split(':').map(Number)

        const endDate = new Date()
        endDate.setHours(hours, minutes, 0, 0)

        menuItem.specialEndsAt = Timestamp.fromDate(endDate)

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