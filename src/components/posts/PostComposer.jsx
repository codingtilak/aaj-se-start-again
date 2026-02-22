import { useState } from 'react';

export default function PostComposer({ onSubmit }) {
  const [content, setContent] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    if (!content.trim()) return;

    await onSubmit(content);
    setContent('');
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <textarea
        maxLength={280}
        placeholder="What's on your mind?"
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />
      <div className="row end">
        <small>{content.length}/280</small>
        <button type="submit">Post thought</button>
      </div>
    </form>
  );
}
