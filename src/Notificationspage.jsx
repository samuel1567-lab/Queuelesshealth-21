
import "./notifications.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Notificationspage() {
  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("queuelessCurrentUser") || "null"
  );

  const [notifications, setNotifications] = useState(() => {
    const saved = JSON.parse(
      localStorage.getItem("queuelessNotifications") || "[]"
    );

    return saved.filter(
      (notification) => notification.email === user?.email
    );
  });

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const saveNotifications = (updatedNotifications) => {
    const allNotifications = JSON.parse(
      localStorage.getItem("queuelessNotifications") || "[]"
    );

    const otherUsersNotifications = allNotifications.filter(
      (notification) => notification.email !== user?.email
    );

    localStorage.setItem(
      "queuelessNotifications",
      JSON.stringify([
        ...otherUsersNotifications,
        ...updatedNotifications,
      ])
    );

    setNotifications(updatedNotifications);
  };

  const markAsRead = (id) => {
    const updated = notifications.map((notification) =>
      notification.id === id
        ? { ...notification, read: true }
        : notification
    );

    saveNotifications(updated);
  };

  const markAllAsRead = () => {
    const updated = notifications.map((notification) => ({
      ...notification,
      read: true,
    }));

    saveNotifications(updated);
  };

  const deleteNotification = (id) => {
    const updated = notifications.filter(
      (notification) => notification.id !== id
    );

    saveNotifications(updated);
  };

  const clearAll = () => {
    if (notifications.length === 0) return;

    if (!window.confirm("Delete all your notifications?")) return;

    saveNotifications([]);
  };

  const getIcon = (type) => {
    const icons = {
      appointment: "📅",
      queue: "⏱️",
      health: "📋",
      general: "🔔",
    };

    return icons[type] || "🔔";
  };

  return (
    <div className="notifications-page">
      <header className="notifications-navbar">
        <h2>♥ QueueLess</h2>

        <button onClick={() => navigate("/dashboard")}>
          ← Back to Dashboard
        </button>
      </header>

      <main className="notifications-container">
        <section className="notifications-heading">
          <span>STAY UPDATED</span>
          <h1>Notifications</h1>
          <p>
            Stay informed about your appointments, virtual queue
            and healthcare activities.
          </p>
        </section>

        <section className="notifications-card">
          <div className="notifications-toolbar">
            <div>
              <h2>All Notifications</h2>
              <p>
                {unreadCount} unread notification
                {unreadCount === 1 ? "" : "s"}
              </p>
            </div>

            <div className="notification-actions">
              <button
                onClick={markAllAsRead}
                disabled={unreadCount === 0}
              >
                Mark all as read
              </button>

              <button
                className="clear-notifications"
                onClick={clearAll}
                disabled={notifications.length === 0}
              >
                Clear all
              </button>
            </div>
          </div>

          {notifications.length === 0 ? (
            <div className="notifications-empty">
              <span>🔔</span>
              <h3>No notifications yet</h3>
              <p>
                Updates about your QueueLess activities will
                appear here.
              </p>
            </div>
          ) : (
            <div className="notifications-list">
              {notifications.map((notification) => (
                <article
                  className={`notification-item ${
                    notification.read ? "read" : "unread"
                  }`}
                  key={notification.id}
                >
                  <div className="notification-icon">
                    {getIcon(notification.type)}
                  </div>

                  <div className="notification-content">
                    <div className="notification-title-row">
                      <h3>{notification.title}</h3>

                      {!notification.read && (
                        <span className="unread-dot"></span>
                      )}
                    </div>

                    <p>{notification.message}</p>

                    <small>
                      {new Date(notification.date).toLocaleString(
                        "en-NG",
                        {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }
                      )}
                    </small>
                  </div>

                  <div className="notification-item-actions">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark read
                      </button>
                    )}

                    <button
                      className="delete-notification"
                      onClick={() =>
                        deleteNotification(notification.id)
                      }
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Notificationspage;
