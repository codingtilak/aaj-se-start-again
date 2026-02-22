export default function PostCard({ post, onLike, onFlag, onReply, canDelete, onDelete }) {
  const createdAt = post.createdAt?.seconds
    ? new Date(post.createdAt.seconds * 1000).toLocaleString()
    : 'just now';

  return (
    <article className="card post-card">
      <div className="row gap">
        <img src={post.photoURL || 'https://placehold.co/48x48'} alt={post.username} className="avatar" />
        <div>
          <p>
            <strong>{post.name}</strong> @{post.username}
          </p>
          <small>posted by {post.username} • {createdAt}</small>
        </div>
      </div>
      <p className="content">{post.content}</p>
      <div className="row gap wrap">
        <button onClick={() => onLike(post)}>👍 {post.likes?.length || 0}</button>
        <button onClick={() => onReply(post)}>💬 {post.replyCount || 0}</button>
        <button onClick={() => onFlag(post)}>🚩 {post.flags?.length || 0}</button>
        {canDelete && <button onClick={() => onDelete(post)}>Delete</button>}
      </div>
    </article>
  );
}
