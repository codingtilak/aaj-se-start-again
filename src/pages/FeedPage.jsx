import { useEffect, useState } from 'react';
import PostComposer from '../components/posts/PostComposer';
import PostCard from '../components/posts/PostCard';
import { useAuth } from '../context/AuthContext';
import { createPost, deleteOwnPost, flagPost, listenToFeed, toggleLike } from '../services/firestore';

export default function FeedPage() {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);

  useEffect(() => listenToFeed(setPosts), []);

  async function onSubmit(content) {
    await createPost({
      uid: user.uid,
      username: user.email.split('@')[0],
      name: user.displayName || 'User',
      photoURL: user.photoURL || '',
      content
    });
  }

  return (
    <section className="stack">
      <PostComposer onSubmit={onSubmit} />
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
