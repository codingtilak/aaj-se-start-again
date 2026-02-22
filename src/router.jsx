import Navbar from './components/layout/Navbar';
import FeedPage from './pages/FeedPage';
import LoginPage from './pages/LoginPage';
import NotificationsPage from './pages/NotificationsPage';
import ProfilePage from './pages/ProfilePage';
import RegisterPage from './pages/RegisterPage';
import SearchPage from './pages/SearchPage';
import { ProtectedRoute } from './context/AuthContext';

function AppLayout({ children }) {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page">{children}</main>
    </div>
  );
}

export const appRoutes = [
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: (
      <ProtectedRoute>
        <AppLayout>
          <FeedPage />
        </AppLayout>
      </ProtectedRoute>
    )
  },
  {
    path: '/profile/:username',
    element: (
      <ProtectedRoute>
        <AppLayout>
          <ProfilePage />
        </AppLayout>
      </ProtectedRoute>
    )
  },
  {
    path: '/notifications',
    element: (
      <ProtectedRoute>
        <AppLayout>
          <NotificationsPage />
        </AppLayout>
      </ProtectedRoute>
    )
  },
  {
    path: '/search',
    element: (
      <ProtectedRoute>
        <AppLayout>
          <SearchPage />
        </AppLayout>
      </ProtectedRoute>
    )
  }
];
