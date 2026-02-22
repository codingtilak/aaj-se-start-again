import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import PostCard from '../components/posts/PostCard';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { deleteOwnPost, flagPost, toggleLike } from '../services/firestore';

export default function ProfilePage() {
  const { username } = useParams();
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const profileQuery = query(collection(db, 'users'), where('username', '==', username));
    const unsubscribe = onSnapshot(profileQuery, (snap) => {
      setProfile(snap.docs[0]?.data() || null);
    });

    return unsubscribe;
  }, [username]);

  useEffect(() => {
    if (!profile?.uid) return undefined;

    const postsQuery = query(collection(db, 'posts'), where('uid', '==', profile.uid));
    return onSnapshot(postsQuery, (snap) => {
      setPosts(snap.docs.map((docSnap) => ({ id: docSnap.id, ...docSnap.data() })).filter((p) => !p.deleted));
    });
  }, [profile?.uid]);

  if (!profile) return <p>User not found.</p>;

  return (
    <section className="stack">
      <article className="card">
        <div className="row gap">
          <img src={profile.photoURL || 'https://placehold.co/72x72'} alt={profile.username} className="avatar lg" />
          <div>
            <h2>{profile.name}</h2>
            <p>@{profile.username}</p>
            <p>{profile.bio || 'No bio yet.'}</p>
            <small>
              Followers: {profile.followers?.length || 0} · Following: {profile.following?.length || 0}
            </small>
          </div>
        </div>
      </article>
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLike={(p) => toggleLike(p.id, user.uid)}
          onFlag={(p) => flagPost(p.id, user.uid)}
          onReply={() => window.alert('Reply modal can be wired here')}
          canDelete={post.uid === user.uid}
          onDelete={(p) => deleteOwnPost(p.id, user.uid)}
        />
      ))}
    </section>
  );
}
