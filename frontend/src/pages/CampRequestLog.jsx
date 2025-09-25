import React, { useEffect, useState } from "react";

function CampRequestLog() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    console.log("Fetching my resource requests...");
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/camp/resource-requestslog", {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setRequests(data);
        } else {
          console.error("Unexpected response:", data);
          setRequests([]);
        }
      })
      .catch((err) => console.error("Error fetching requests:", err));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📜 My Resource Request Log</h2>
      {requests.length === 0 ? (
        <p className="text-gray-500">No resource requests yet.</p>
      ) : (
        <ul className="space-y-4">
          {requests.map((req) => (
            <li
              key={req.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
            >
              <p className="text-lg font-semibold">
                {req.type} — {req.quantity}
              </p>
              <p className="text-sm text-gray-500">
                Requested on: {new Date(req.created_at).toLocaleString()}
              </p>
              <p
                className={`mt-2 text-sm font-medium ${
                  req.status === "Approved"
                    ? "text-green-600"
                    : req.status === "Rejected"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                Status: {req.status}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default CampRequestLog;
