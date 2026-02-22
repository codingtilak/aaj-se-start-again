import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  return (
    <nav className="navbar">
      <h1>Social Thoughts</h1>
      <div className="nav-links">
        <Link to="/">Feed</Link>
        <Link to="/search">Search</Link>
        <Link to="/notifications">Notifications</Link>
        {user?.email && <Link to={`/profile/${user.email.split('@')[0]}`}>Profile</Link>}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </nav>
  );
}
