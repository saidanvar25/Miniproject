// import React, { useEffect, useState } from "react";

// function AdminResourceRequests() {
//   const [requests, setRequests] = useState([]);

//   useEffect(() => {
//     console.log("Fetching resource requests (Admin)...");
//     const token = localStorage.getItem("token");

//     fetch("http://127.0.0.1:5000/api/admin/resource-requests", {
//       headers: {
//         "Authorization": `Bearer ${token}`,
//       },
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         console.log("Resource requests data:", data);
//         if (Array.isArray(data)) {
//           setRequests(data);
//         } else {
//           console.error("Unexpected response:", data);
//           setRequests([]);
//         }
//       })
//       .catch((err) => console.error("Error fetching resource requests:", err));
//   }, []);

//   return (
//     <div>
//       <h2 className="text-2xl font-bold mb-4">📦 Camp Resource Requests</h2>
//       {requests.length === 0 ? (
//         <p className="text-gray-500">No resource requests found.</p>
//       ) : (
//         <ul className="space-y-4">
//           {requests.map((camp) => (
//             <li
//               key={camp.camp_id}
//               className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
//             >
//               {/* Camp Info */}
//               <p className="text-lg font-semibold mb-2">{camp.camp_name}</p>
//               <p className="text-sm text-gray-600">📍 {camp.camp_location}</p>
//               {camp.manager_email && (
//                 <p className="text-sm text-gray-700 mb-2">
//                   👤 Manager: {camp.manager_name} (
//                   <a
//                     href={`mailto:${camp.manager_email}`}
//                     className="text-blue-500 underline"
//                   >
//                     {camp.manager_email}
//                   </a>
//                   )
//                 </p>
//               )}

//               {/* Resources */}
//               {camp.resources && camp.resources.length > 0 && (
//                 <div>
//                   <h4 className="font-semibold mb-1">Requested Resources:</h4>
//                   <ul className="list-disc pl-5 text-gray-700">
//                     {camp.resources.map((r, idx) => (
//                       <li key={idx}>
//                         {r.type} —{" "}
//                         <span className="font-medium">{r.quantity}</span> (
//                         {r.status})
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default AdminResourceRequests;


import React, { useEffect, useState } from "react";

function AdminResourceRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    console.log("Fetching resource requests (Admin)...");
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/admin/resource-requests", {
      headers: {
        "Authorization": `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Resource requests data:", data);
        if (Array.isArray(data)) {
          setRequests(data);
        } else {
          console.error("Unexpected response:", data);
          setRequests([]);
        }
      })
      .catch((err) => console.error("Error fetching resource requests:", err));
  }, []);

  // Handle approve/reject for the entire camp request
  const handleDecision = (campId, decision) => {
    const token = localStorage.getItem("token");

    fetch(`http://127.0.0.1:5000/api/admin/resource-requests/camp/${campId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ status: decision }),
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || `Requests ${decision}`);
        // update state locally
        setRequests((prev) =>
          prev.map((camp) =>
            camp.camp_id === campId
              ? {
                  ...camp,
                  resources: camp.resources.map((r) => ({
                    ...r,
                    status: decision,
                  })),
                }
              : camp
          )
        );
      })
      .catch((err) => console.error("Error updating camp request:", err));
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">📦 Camp Resource Requests</h2>
      {requests.length === 0 ? (
        <p className="text-gray-500">No resource requests found.</p>
      ) : (
        <ul className="space-y-4">
          {requests.map((camp) => (
            <li
              key={camp.camp_id}
              className="bg-white p-4 rounded-lg shadow-md border border-gray-200"
            >
              {/* Camp Info */}
              <p className="text-lg font-semibold mb-2">{camp.camp_name}</p>
              <p className="text-sm text-gray-600">📍 {camp.camp_location}</p>
              {camp.manager_email && (
                <p className="text-sm text-gray-700 mb-2">
                  👤 Manager: {camp.manager_name} (
                  <a
                    href={`mailto:${camp.manager_email}`}
                    className="text-blue-500 underline"
                  >
                    {camp.manager_email}
                  </a>
                  )
                </p>
              )}

              {/* Resources */}
              {camp.resources && camp.resources.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-1">Requested Resources:</h4>
                  <ul className="list-disc pl-5 text-gray-700">
                    {camp.resources.map((r) => (
                      <li key={r.id}>
                        {r.type} —{" "}
                        <span className="font-medium">{r.quantity}</span> (
                        {r.status})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Approve/Reject for full request */}
              {camp.resources.some((r) => r.status === "Pending") && (
                <div className="mt-3">
                  <button
                    onClick={() => handleDecision(camp.camp_id, "Approved")}
                    className="bg-green-500 text-white px-3 py-1 rounded mr-2"
                  >
                    Approve All
                  </button>
                  <button
                    onClick={() => handleDecision(camp.camp_id, "Rejected")}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Reject All
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AdminResourceRequests;


