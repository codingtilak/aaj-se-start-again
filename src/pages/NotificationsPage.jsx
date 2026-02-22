import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { listenNotifications, markNotificationAsRead } from '../services/notifications';

export default function NotificationsPage() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => listenNotifications(user.uid, setNotifications), [user.uid]);

  return (
    <section className="stack">
      <h2>Notifications</h2>
      {notifications.length === 0 && <p className="card">No notifications yet.</p>}
      {notifications.map((item) => (
        <article key={item.id} className={`card ${item.read ? '' : 'unread'}`}>
          <p>
            <strong>{item.type}</strong> from {item.senderUid}
          </p>
          <small>{item.createdAt?.seconds ? new Date(item.createdAt.seconds * 1000).toLocaleString() : 'just now'}</small>
          {!item.read && <button onClick={() => markNotificationAsRead(item.id)}>Mark as read</button>}
        </article>
      ))}
    </section>
  );
}
