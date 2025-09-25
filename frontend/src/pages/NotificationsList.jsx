// import React, { useEffect, useState } from "react";

// function NotificationList({ campId }) {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch(`http://127.0.0.1:5000/api/camp/notifications?camp_id=${campId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setNotifications(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching notifications:", err);
//         setLoading(false);
//       });
//   }, [campId]);

//   if (loading) {
//     return <p>Loading notifications...</p>;
//   }

//   return (
//     <div className="p-4 border rounded mt-4">
//       <h3 className="text-lg font-bold mb-2">Incoming Notifications</h3>
//       {notifications.length === 0 ? (
//         <p className="text-gray-500">No notifications yet.</p>
//       ) : (
//         <ul>
//           {notifications.map((n) => (
//             <li key={n.id} className="border-b py-2">
//               <span className="font-semibold">Camp {n.camp_id}:</span> {n.message}
//               <br />
//               <small className="text-gray-500">
//                 {new Date(n.created_at).toLocaleString()}
//               </small>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default NotificationList;




// const NotificationsList = ({ campId }) => {
//   const [notifications, setNotifications] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (!campId) {
//       console.warn("⚠️ No campId provided!");
//       return;
//     }

//     console.log("Fetching notifications for campId:", campId);
//     fetch(`http://127.0.0.1:5000/api/camp/notifications?camp_id=${campId}`)
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Notifications data:", data);
//         setNotifications(data);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching notifications:", err);
//         setLoading(false);
//       });
//   }, [campId]);

//   if (loading) return <p>Loading notifications...</p>;

//   return (
//     <div>
//       <h2>Incoming Notifications</h2>
//       {notifications.length === 0 ? (
//         <p>No notifications yet</p>
//       ) : (
//         <ul>
//           {notifications.map((n) => (
//             <li key={n.id}>{n.message}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// };


import React, { useEffect, useState } from "react";

function NotificationsList() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    console.log("Fetching notifications...");
    const token = localStorage.getItem("token"); // ✅ saved at login

    fetch("http://127.0.0.1:5000/api/camp/notifications", {
      headers: {
        "Authorization": `Bearer ${token}`, // ✅ include JWT
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Notifications data:", data);
        if (Array.isArray(data)) {
          setNotifications(data);
        } else {
          console.error("Unexpected response:", data);
          setNotifications([]);
        }
      })
      .catch((err) => console.error("Error fetching notifications:", err));
  }, []); // 🚀 runs once

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Incoming Notifications</h2>
      {notifications.length === 0 ? (
        <p className="text-gray-500">No notifications yet.</p>
      ) : (
        <ul className="space-y-4">
          {notifications.map((n) => (
            <li
              key={n.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
            >
              {/* Main message */}
              <p className="text-lg font-semibold mb-2">{n.message}</p>

              {/* Date */}
              <p className="text-sm text-gray-500 mb-2">
                Sent at: {new Date(n.created_at).toLocaleString()}
              </p>

              {/* Camp details */}
              {n.camp && (
                <p className="text-sm text-blue-600 mb-1">
                  📍 From camp: <strong>{n.camp.name}</strong> ({n.camp.location})
                </p>
              )}

              {/* Manager email */}
              {n.manager_email && (
                <p className="text-sm text-gray-700 mb-2">
                  ✉️ Contact: <a href={`mailto:${n.manager_email}`} className="text-blue-500 underline">{n.manager_email}</a>
                </p>
              )}

              {/* Resources */}
              {n.resources && n.resources.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-1">Shared Resources:</h4>
                  <ul className="list-disc pl-5 text-gray-700">
                    {n.resources.map((r, idx) => (
                      <li key={idx}>
                        {r.type} — <span className="font-medium">{r.quantity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotificationsList;
