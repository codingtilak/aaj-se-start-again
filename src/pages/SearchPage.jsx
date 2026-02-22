import { useState } from 'react';
import { Link } from 'react-router-dom';
import { searchUsersByUsername } from '../services/firestore';

export default function SearchPage() {
  const [term, setTerm] = useState('');
  const [results, setResults] = useState([]);

  async function handleSearch(event) {
    event.preventDefault();
    const users = await searchUsersByUsername(term);
    setResults(users);
  }

  return (
    <section className="stack">
      <form className="card row gap" onSubmit={handleSearch}>
        <input
          value={term}
          onChange={(event) => setTerm(event.target.value)}
          placeholder="Search by username"
        />
        <button type="submit">Search</button>
      </form>

      {results.map((user) => (
        <article className="card" key={user.uid}>
          <p>
            <strong>{user.name}</strong> @{user.username}
          </p>
          <p>{user.bio || 'No bio.'}</p>
          <Link to={`/profile/${user.username}`}>View profile</Link>
        </article>
      ))}
    </section>
  );
}
