
import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Week 7: Order status sequence
export const STATUSES = [
  'Received',
  'Preparing',
  'Ready',
  'Collected'
]

// Place orders
export async function placeOrders(user, cart, details) {
  if (!user?.uid) {
    throw new Error('Please log in before placing an order.')
  }

  if (!cart.length) {
    throw new Error('Your cart is empty.')
  }

  const byVendor = new Map()

  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? []

    byVendor.set(line.item.vendorId, [
      ...lines,
      line,
    ])
  }

  const batch = writeBatch(db)

  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders'))

    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,

      vendorId,
      vendorName: lines[0].item.vendorName,

      // NEW: Week 7 vendor ownership
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,

      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),

      total: lines.reduce(
        (sum, { item, qty }) =>
          sum + item.price * qty,
        0
      ),

      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

  await batch.commit()
}

// Subscribe to student's own orders
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(
    collection(db, 'orders'),
    where('studentUid', '==', uid)
  )

  return onSnapshot(
    q,

    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) -
          (a.createdAt?.toMillis?.() ?? 0)
      )

      onData(orders)
    },

    onError
  )
}

// Student changes pickup time
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(
    doc(db, 'orders', orderId),
    { pickupTime }
  )
}

// Student cancels an order
export function cancelOrder(orderId) {
  return deleteDoc(
    doc(db, 'orders', orderId)
  )
}

// NEW: Week 7 - Subscribe to vendor's incoming orders
export function subscribeToVendorOrders(
  ownerUid,
  onData,
  onError
) {
  const q = query(
    collection(db, 'orders'),
    where('vendorOwnerUid', '==', ownerUid)
  )

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }))

      onData(orders)
    },
    onError
  )
}

// NEW: Week 7 - Vendor updates order status
export function updateOrderStatus(orderId, status) {
  return updateDoc(
    doc(db, 'orders', orderId),
    { status }
  )
}
