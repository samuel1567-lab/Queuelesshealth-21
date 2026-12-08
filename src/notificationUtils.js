
export function addNotification(email, title, message, type = "general") {
  if (!email) return;

  const notifications = JSON.parse(
    localStorage.getItem("queuelessNotifications") || "[]"
  );

  const newNotification = {
    id: Date.now() + Math.random(),
    email,
    title,
    message,
    type,
    date: new Date().toISOString(),
    read: false,
  };

  localStorage.setItem(
    "queuelessNotifications",
    JSON.stringify([newNotification, ...notifications])
  );
}
