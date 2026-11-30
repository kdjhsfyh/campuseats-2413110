import {
  collection,
  doc,
  onSnapshot,
  writeBatch,
  query,
  where,
  getDocs,
  addDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase.js";

const list = (snapshot) =>
  snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));

// Students only see approved stalls.
export function subscribeToVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", true));

  return onSnapshot(q, (snapshot) => onData(list(snapshot)), onError);
}

// Subscribe to one vendor.
export function subscribeToVendor(vendorId, onData, onError) {
  return onSnapshot(
    doc(db, "vendors", vendorId),
    (snap) => onData(snap.exists() ? { id: snap.id, ...snap.data() } : null),
    onError,
  );
}

// Subscribe to the current user's stall.
export function subscribeToMyVendor(uid, onData, onError) {
  const q = query(collection(db, "vendors"), where("ownerUid", "==", uid));

  return onSnapshot(
    q,
    (snapshot) => onData(list(snapshot)[0] ?? null),
    onError,
  );
}

// Subscribe to pending vendor applications.
export function subscribeToPendingVendors(onData, onError) {
  const q = query(collection(db, "vendors"), where("approved", "==", false));

  return onSnapshot(q, (snapshot) => onData(list(snapshot)), onError);
}

// Subscribe to menu items.
export function subscribeToMenu(vendorId, onData, onError) {
  return onSnapshot(
    collection(db, "vendors", vendorId, "menu"),
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// Generate searchable keywords from menu item details.
function buildKeywords(item) {
  const text = [item.name, item.description, item.category]
    .filter(Boolean)
    .join(" ");

  return [...new Set(text.toLowerCase().match(/[a-z0-9]+/g) || [])];
}

// Search menu items using Firestore array-contains.
export function subscribeToMenuSearch(vendorId, word, onData, onError) {
  const menuQuery = query(
    collection(db, "vendors", vendorId, "menu"),
    where("keywords", "array-contains", word.toLowerCase()),
  );

  return onSnapshot(
    menuQuery,
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          vendorId,
          ...d.data(),
        })),
      ),
    onError,
  );
}

// Student applies to become a vendor.
export async function applyAsVendor(user, { name, location, openHours }) {
  const existingQuery = query(
    collection(db, "vendors"),
    where("ownerUid", "==", user.uid),
  );

  const existing = await getDocs(existingQuery);

  if (!existing.empty) {
    throw new Error("You already have a vendor application.");
  }

  return addDoc(collection(db, "vendors"), {
    name,
    location,
    openHours,
    isOpen: false,
    approved: false,
    ownerUid: user.uid,
    createdAt: serverTimestamp(),
  });
}

// Admin approves the stall and changes the owner's role.
export async function approveVendor(vendor) {
  const batch = writeBatch(db);

  batch.update(doc(db, "vendors", vendor.id), {
    approved: true,
  });

  batch.update(doc(db, "users", vendor.ownerUid), {
    role: "vendor",
  });

  await batch.commit();
}

// Vendor opens or closes their stall.
export const setVendorOpen = (vendorId, isOpen) =>
  updateDoc(doc(db, "vendors", vendorId), { isOpen });

// Vendor adds a menu item.
export async function addMenuItem(vendorId, item) {
  const ref = doc(collection(db, "vendors", vendorId, "menu"));

  await setDoc(ref, {
    ...item,
    keywords: buildKeywords(item),
    photoUrl: item.photoUrl || null,
    available: true,
  });
}

// Vendor changes item availability.
export const setItemAvailable = (vendorId, itemId, available) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), {
    available,
  });

// Vendor updates a menu item's search keywords.
export const updateMenuItemKeywords = (vendorId, item, keywords) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", item.id), {
    keywords: [
      ...new Set([
        ...buildKeywords(item),
        ...keywords
          .split(",")
          .map((word) => word.trim().toLowerCase())
          .filter(Boolean),
      ]),
    ],
  });

// Vendor updates an existing menu item's photo.
export const updateMenuItemPhoto = (vendorId, itemId, photoUrl) =>
  updateDoc(doc(db, "vendors", vendorId, "menu", itemId), {
    photoUrl: photoUrl.trim() || null,
  });

// Vendor deletes a menu item.
export const deleteMenuItem = (vendorId, itemId) =>
  deleteDoc(doc(db, "vendors", vendorId, "menu", itemId));

// Seed demo data with approved stalls.
export async function seedDemoData(vendors) {
  const batch = writeBatch(db);

  for (const { menu, id, ...vendor } of vendors) {
    batch.set(doc(db, "vendors", id), {
      ...vendor,
      approved: true,
      ownerUid: null,
    });

    for (const { id: itemId, ...item } of menu) {
      batch.set(doc(db, "vendors", id, "menu", itemId), {
        ...item,
        keywords: buildKeywords(item),
      });
    }
  }

  await batch.commit();
}
