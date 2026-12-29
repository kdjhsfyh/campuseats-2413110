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
  getDocFromCache,
} from "firebase/firestore";

import { db } from "../firebase.js";

export const ORDER_STATUSES = ["Received", "Preparing", "Ready", "Collected"];

export async function validateVendors(cart) {
  const vendorIds = [...new Set(cart.map((line) => line.item.vendorId))];

  for (const vendorId of vendorIds) {
    const vendorRef = doc(db, "vendors", vendorId);
    let vendorSnapshot;

    try {
      vendorSnapshot = await getDoc(vendorRef);
    } catch (error) {
      if (error.code === "unavailable") {
        vendorSnapshot = await getDocFromCache(vendorRef);
      } else {
        throw error;
      }
    }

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
}

export function placeOrders(user, cart, details) {
  const byVendor = new Map();

  for (const line of cart) {
    const vendorId = line.item.vendorId;
    const lines = byVendor.get(vendorId) ?? [];

    byVendor.set(vendorId, [...lines, line]);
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

  return batch.commit();
}

function subscribeWhere(field, value, onData, onError) {
  const q = query(collection(db, "orders"), where(field, "==", value));

  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data({ serverTimestamps: "estimate" }),
        pending: d.metadata.hasPendingWrites,
      }));

      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0),
      );

      onData(orders, snapshot.metadata.fromCache);
    },
    onError,
  );
}

export function subscribeToMyOrders(uid, onData, onError) {
  return subscribeWhere("studentUid", uid, onData, onError);
}

export function subscribeToVendorOrders(uid, onData, onError) {
  return subscribeWhere("vendorOwnerUid", uid, onData, onError);
}

export function updateOrderStatus(orderId, status) {
  if (!ORDER_STATUSES.includes(status)) {
    throw new Error("Invalid order status.");
  }

  return updateDoc(doc(db, "orders", orderId), {
    status,
  });
}

export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), {
    pickupTime,
  });
}

export function cancelOrder(orderId) {
  return deleteDoc(doc(db, "orders", orderId));
}
