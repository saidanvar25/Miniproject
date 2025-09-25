// import React, { useState } from "react";

// function NotificationForm({ campId }) {
//   const [message, setMessage] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     fetch(`http://127.0.0.1:5000/api/camp/${campId}/notify`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ message }),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         alert(data.message);
//         setMessage("");
//       })
//       .catch((err) => console.error("Error sending notification:", err));
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-4 border rounded">
//       <h3 className="text-lg font-bold mb-2">Send Resource Notification</h3>
//       <textarea
//         className="w-full border p-2 mb-2"
//         placeholder="Enter message (e.g., We have extra blankets)"
//         value={message}
//         onChange={(e) => setMessage(e.target.value)}
//         required
//       />
//       <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
//         Send
//       </button>
//     </form>
//   );
// }

// export default NotificationForm;


import React, { useState } from "react";

function NotificationForm() {
  const [message, setMessage] = useState("");
  const [resources, setResources] = useState([{ type: "", quantity: "" }]);

  // Add new resource row
  const addResource = () => {
    setResources([...resources, { type: "", quantity: "" }]);
  };

  // Handle resource input change
  const handleResourceChange = (index, field, value) => {
    const newResources = [...resources];
    newResources[index][field] = value;
    setResources(newResources);
  };

  // Remove a resource row
  const removeResource = (index) => {
    const newResources = [...resources];
    newResources.splice(index, 1);
    setResources(newResources);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token"); // ✅ use JWT

    fetch("http://127.0.0.1:5000/api/camp/notify", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`, // ✅ include JWT
      },
      body: JSON.stringify({ message, resources }), // 🚀 no campId here
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Notification sent!");
        setMessage("");
        setResources([{ type: "", quantity: "" }]);
      })
      .catch((err) => console.error("Error sending notification:", err));
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-white shadow">
      <h3 className="text-lg font-bold mb-2">Send Resource Notification</h3>

      {/* Message */}
      <textarea
        className="w-full border p-2 mb-4"
        placeholder="Enter message (e.g., We have extra supplies)"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        required
      />

      {/* Resource Fields */}
      <div className="space-y-3 mb-4">
        {resources.map((res, index) => (
          <div key={index} className="flex gap-2 items-center">
            <input
              type="text"
              placeholder="Resource type (e.g., Food, Water)"
              className="border p-2 flex-1"
              value={res.type}
              onChange={(e) =>
                handleResourceChange(index, "type", e.target.value)
              }
              required
            />
            <input
              type="number"
              placeholder="Quantity"
              className="border p-2 w-32"
              value={res.quantity}
              onChange={(e) =>
                handleResourceChange(index, "quantity", e.target.value)
              }
              required
            />
            {resources.length > 1 && (
              <button
                type="button"
                className="bg-red-500 text-white px-2 py-1 rounded"
                onClick={() => removeResource(index)}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add More Resources */}
      <button
        type="button"
        className="bg-gray-500 text-white px-3 py-1 rounded mb-3"
        onClick={addResource}
      >
        + Add Resource
      </button>

      {/* Submit */}
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Send Notification
      </button>
    </form>
  );
}

export default NotificationForm;
