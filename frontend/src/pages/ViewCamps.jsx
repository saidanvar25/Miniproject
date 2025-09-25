import React, { useEffect, useState } from "react";

function AdminCampList() {
  const [camps, setCamps] = useState([]);

  useEffect(() => {
    console.log("Fetching all camps (Admin)...");
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/admin/camps", {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCamps(data);
        } else {
          console.error("Unexpected response:", data);
          setCamps([]);
        }
      })
      .catch((err) => console.error("Error fetching camps:", err));
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">🏕️ All Relief Camps</h2>
      {camps.length === 0 ? (
        <p className="text-gray-500">No camps found.</p>
      ) : (
        <ul className="space-y-4">
          {camps.map((camp) => (
            <li
              key={camp.id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
            >
              <p className="text-lg font-semibold mb-2">{camp.name}</p>
              <p className="text-sm text-gray-600">📍 {camp.location}</p>
              <p className="text-sm text-gray-600">
                Capacity: {camp.capacity} | Current: {camp.current_occupancy}
              </p>
              {camp.manager && (
                <p className="text-sm text-blue-600 mt-2">
                  👤 Manager: {camp.manager.username} ({camp.manager.email})
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminCampList;
