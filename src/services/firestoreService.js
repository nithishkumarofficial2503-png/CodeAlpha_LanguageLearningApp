import { db } from '../firebase/config.js';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  setDoc,
  updateDoc,
  addDoc,
  deleteDoc,
  serverTimestamp,
  orderBy,
  limit
} from 'firebase/firestore';

export async function getUserProfile(uid) {
  const docRef = doc(db, 'users', uid);
  const snapshot = await getDoc(docRef);
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function updateUserProfile(uid, updates) {
  const docRef = doc(db, 'users', uid);
  await updateDoc(docRef, updates);
}

export async function fetchCollection(collectionName, filter = null) {
  const ref = collection(db, collectionName);
  if (filter) {
    const q = query(ref, where(filter.field, filter.operator, filter.value));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
  }
  const snapshot = await getDocs(ref);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}

export async function getUserDocument(collectionName, uid) {
  const docRef = doc(db, collectionName, uid);
  const snapshot = await getDoc(docRef);
  return snapshot.exists() ? { id: snapshot.id, ...snapshot.data() } : null;
}

export async function saveUserDocument(collectionName, uid, data) {
  const docRef = doc(db, collectionName, uid);
  await setDoc(docRef, { ...data, updatedAt: serverTimestamp() }, { merge: true });
}

export async function addDocument(collectionName, data) {
  const docRef = await addDoc(collection(db, collectionName), { ...data, createdAt: serverTimestamp() });
  return docRef.id;
}

export async function updateDocument(collectionName, docId, data) {
  const docRef = doc(db, collectionName, docId);
  await updateDoc(docRef, { ...data, updatedAt: serverTimestamp() });
}

export async function deleteDocument(collectionName, docId) {
  const docRef = doc(db, collectionName, docId);
  await deleteDoc(docRef);
}

export async function fetchTopLeaderboard(limitCount = 10) {
  const q = query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(limitCount));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }));
}
