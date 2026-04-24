import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '../services/firebase';

/**
 * Generic Firestore hook for a given collection name.
 *
 * @param {string} collectionName - Name of the Firestore collection
 * @returns {{ data, loading, error, refetch, add, update, remove, getById }}
 */
export function useFirestore(collectionName) {
  const [data, setData]       = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const q = query(collection(db, collectionName), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch (err) {
      // If no index yet (no data / orderBy fails), fall back to unordered
      try {
        const snap = await getDocs(collection(db, collectionName));
        setData(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      } catch (fallbackErr) {
        setError(fallbackErr.message);
      }
    } finally {
      setLoading(false);
    }
  }, [collectionName]);

  useEffect(() => { fetchAll(); }, [fetchAll]);

  const getById = async (id) => {
    const snap = await getDoc(doc(db, collectionName, id));
    if (!snap.exists()) throw new Error('Document not found');
    return { id: snap.id, ...snap.data() };
  };

  const add = async (data) => {
    const ref = await addDoc(collection(db, collectionName), {
      ...data,
      createdAt: serverTimestamp(),
    });
    await fetchAll();
    return ref.id;
  };

  const update = async (id, data) => {
    await updateDoc(doc(db, collectionName, id), { ...data, updatedAt: serverTimestamp() });
    await fetchAll();
  };

  const remove = async (id) => {
    await deleteDoc(doc(db, collectionName, id));
    await fetchAll();
  };

  return { data, loading, error, refetch: fetchAll, add, update, remove, getById };
}
