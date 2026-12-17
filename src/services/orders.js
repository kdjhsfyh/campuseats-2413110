import {
  collection,
  getDoc,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";

import { db } from "../firebase.js";

// Available order statuses for vendors.
export const ORDER_STATUSES = ["Received", "Preparing", "Ready", "Collected"];

// Create one order per vendor from the student's cart.
export async function placeOrders(user, cart, details) {
  const byVendor = new Map();

  for (const line of cart) {
    const vendorId = line.item.vendorId;
    const lines = byVendor.get(vendorId) ?? [];

    byVendor.set(vendorId, [...lines, line]);
  }
  for (const vendorId of byVendor.keys()) {
    const vendorRef = doc(db, "vendors", vendorId);
    const vendorSnapshot = await getDoc(vendorRef);

    if (!vendorSnapshot.exists()) {
      throw new Error("A shop in your cart could not be found.");
    }

    const vendor = vendorSnapshot.data();

    if (!vendor.approved || vendor.isOpen !== true) {
      throw new Error(
        `${vendor.name} is currently closed or unavailable. Please remove its items from your cart.`,
      );
    }
  }
  const batch = writeBatch(db);

  for (const [vendorId, lines] of byVendor) {
    const orderRef = doc(collection(db, "orders"));

    batch.set(orderRef, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,

      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),

      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),

      status: "Received",
      createdAt: serverTimestamp(),
    });
  }

  await batch.commit();
}

// Subscribe to a student's own orders.
export function subscribeToMyOrders(uid, onData, onError) {
  const ordersQuery = query(
    collection(db, "orders"),
    where("studentUid", "==", uid),
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0),
      );

      onData(orders);
    },
    onError,
  );
}

// Subscribe to orders belonging to a vendor.
export function subscribeToVendorOrders(uid, onData, onError) {
  const ordersQuery = query(
    collection(db, "orders"),
    where("vendorOwnerUid", "==", uid),
  );

  return onSnapshot(
    ordersQuery,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0),
      );

      onData(orders);
    },
    onError,
  );
}

// Update an order's status.
export function updateOrderStatus(orderId, status) {
  if (!ORDER_STATUSES.includes(status)) {
    throw new Error("Invalid order status.");
  }

  return updateDoc(doc(db, "orders", orderId), {
    status,
  });
}

// Allow students to change their pickup time.
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), {
    pickupTime,
  });
}

// Allow students to cancel their orders.
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, "orders", orderId));
}
