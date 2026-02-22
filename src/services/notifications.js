import {
  addDoc,
  collection,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase/config';

const notificationsCol = collection(db, 'notifications');

export function notify({ senderUid, receiverUid, type, postId = null }) {
  if (!receiverUid || senderUid === receiverUid) return Promise.resolve();

  return addDoc(notificationsCol, {
    senderUid,
    receiverUid,
    type,
    postId,
    createdAt: serverTimestamp(),
    read: false
  });
}

export function listenNotifications(uid, callback) {
  const q = query(
    notificationsCol,
    where('receiverUid', '==', uid),
    orderBy('createdAt', 'desc')
  );

  return onSnapshot(q, (snap) => {
    callback(snap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })));
  });
}

export async function markNotificationAsRead(notificationId) {
  await updateDoc(doc(db, 'notifications', notificationId), { read: true });
}
