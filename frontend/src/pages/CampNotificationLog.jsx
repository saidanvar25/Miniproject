import React, { useEffect, useState } from "react";

function CampNotificationLog() {
  const [notifications, setNotifications] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ message: "", resources: [] });

  const token = localStorage.getItem("token");

  // ✅ Fetch own notifications
  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/camp/my-notifications", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(setNotifications)
      .catch((err) => console.error("Error:", err));
  }, [token]);

  // ✅ Handle Delete
  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this notification?")) return;
    fetch(`http://127.0.0.1:5000/api/camp/notifications/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then(() => setNotifications(notifications.filter((n) => n.id !== id)));
  };

  // ✅ Handle Edit
  const handleEdit = (n) => {
    setEditing(n.id);
    setForm({ message: n.message, resources: n.resources });
  };

  // ✅ Save Edit
  const handleSave = (id) => {
    fetch(`http://127.0.0.1:5000/api/camp/notifications/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify(form),
    })
      .then((res) => res.json())
      .then(() => {
        setEditing(null);
        // Refresh list
        fetch("http://127.0.0.1:5000/api/camp/my-notifications", {
          headers: { Authorization: `Bearer ${token}` },
        })
          .then((res) => res.json())
          .then(setNotifications);
      });
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📋 My Camp Notifications</h2>
      {notifications.length === 0 ? (
        <p>No notifications yet.</p>
      ) : (
        <ul className="space-y-4">
          {notifications.map((n) => (
            <li key={n.id} className="bg-white p-4 rounded shadow border">
              {editing === n.id ? (
                <>
                  <textarea
                    className="w-full border p-2"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                  <button
                    className="bg-green-500 text-white px-3 py-1 rounded mt-2"
                    onClick={() => handleSave(n.id)}
                  >
                    Save
                  </button>
                  <button
                    className="bg-gray-500 text-white px-3 py-1 rounded mt-2 ml-2"
                    onClick={() => setEditing(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <>
                  <p className="font-semibold">{n.message}</p>
                  <p className="text-sm text-gray-500">
                    Sent at: {new Date(n.created_at).toLocaleString()}
                  </p>
                  <div className="mt-2 space-x-2">
                    <button
                      className="bg-blue-500 text-white px-3 py-1 rounded"
                      onClick={() => handleEdit(n)}
                    >
                      Edit
                    </button>
                    <button
                      className="bg-red-500 text-white px-3 py-1 rounded"
                      onClick={() => handleDelete(n.id)}
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CampNotificationLog;
