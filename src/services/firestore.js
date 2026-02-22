import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  where
} from 'firebase/firestore';
import { db } from '../firebase/config';

export const usersCol = collection(db, 'users');
export const postsCol = collection(db, 'posts');
export const repliesCol = collection(db, 'replies');
export const notificationsCol = collection(db, 'notifications');

export async function reserveUsername(username, uid) {
  const normalized = username.trim().toLowerCase();
  const usernameRef = doc(db, 'usernames', normalized);

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(usernameRef);
    if (snap.exists() && snap.data().uid !== uid) {
      throw new Error('Username already taken');
    }

    tx.set(usernameRef, { uid, username: normalized, updatedAt: serverTimestamp() });
  });

  return normalized;
}

export async function upsertUserProfile({ uid, name, username, photoURL, bio = '' }) {
  const normalized = await reserveUsername(username, uid);
  await setDoc(
    doc(usersCol, uid),
    {
      uid,
      name,
      username: normalized,
      photoURL: photoURL || '',
      bio,
      followers: [],
      following: [],
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    },
    { merge: true }
  );
}

export async function createPost({ uid, username, name, photoURL, content }) {
  return addDoc(postsCol, {
    uid,
    username,
    name,
    photoURL,
    content: content.trim(),
    likes: [],
    flags: [],
    replyCount: 0,
    deleted: false,
    createdAt: serverTimestamp()
  });
}

export function listenToFeed(callback) {
  const q = query(postsCol, where('deleted', '==', false), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((item) => ({ id: item.id, ...item.data() })));
  });
}

export async function toggleLike(postId, uid) {
  const postRef = doc(postsCol, postId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(postRef);
    if (!snap.exists()) throw new Error('Post not found');

    const post = snap.data();
    const currentLikes = new Set(post.likes || []);
    if (currentLikes.has(uid)) {
      currentLikes.delete(uid);
    } else {
      currentLikes.add(uid);
    }

    tx.update(postRef, { likes: [...currentLikes] });
  });
}

export async function flagPost(postId, uid) {
  const postRef = doc(postsCol, postId);

  await runTransaction(db, async (tx) => {
    const snap = await tx.get(postRef);
    if (!snap.exists()) throw new Error('Post not found');

    const post = snap.data();
    const flags = new Set(post.flags || []);
    flags.add(uid);

    tx.update(postRef, {
      flags: [...flags],
      deleted: flags.size >= 10
    });
  });
}

export async function addReply({ postId, uid, username, name, photoURL, content }) {
  await addDoc(repliesCol, {
    postId,
    uid,
    username,
    name,
    photoURL,
    content: content.trim(),
    createdAt: serverTimestamp()
  });

  await updateDoc(doc(postsCol, postId), { replyCount: increment(1) });
}

export async function deleteOwnPost(postId, uid) {
  const postRef = doc(postsCol, postId);
  const snap = await getDoc(postRef);
  if (!snap.exists()) return;
  if (snap.data().uid !== uid) throw new Error('Unauthorized delete');

  await deleteDoc(postRef);
}

export async function searchUsersByUsername(prefix) {
  const normalized = prefix.trim().toLowerCase();
  if (!normalized) return [];

  const q = query(
    usersCol,
    where('username', '>=', normalized),
    where('username', '<=', `${normalized}\uf8ff`),
    orderBy('username')
  );

  const snap = await getDocs(q);
  return snap.docs.map((item) => ({ id: item.id, ...item.data() }));
}

export async function followUser(currentUid, targetUid) {
  if (currentUid === targetUid) throw new Error('Cannot follow yourself');

  const currentRef = doc(usersCol, currentUid);
  const targetRef = doc(usersCol, targetUid);

  await runTransaction(db, async (tx) => {
    const [currentSnap, targetSnap] = await Promise.all([tx.get(currentRef), tx.get(targetRef)]);
    if (!currentSnap.exists() || !targetSnap.exists()) throw new Error('User not found');

    const current = currentSnap.data();
    const target = targetSnap.data();

    const following = new Set(current.following || []);
    const followers = new Set(target.followers || []);

    if (following.has(targetUid)) {
      following.delete(targetUid);
      followers.delete(currentUid);
    } else {
      following.add(targetUid);
      followers.add(currentUid);
    }

    tx.update(currentRef, { following: [...following] });
    tx.update(targetRef, { followers: [...followers] });
  });
}
