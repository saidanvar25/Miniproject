import React, { useState } from "react";

function CampResourceRequestForm() {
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

  // Submit multiple resources in one request
  const handleSubmit = (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    fetch("http://127.0.0.1:5000/api/camp/resource-requests", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
      body: JSON.stringify({ resources }), // 🚀 send array
    })
      .then((res) => res.json())
      .then((data) => {
        alert(data.message || "Resource request submitted!");
        setResources([{ type: "", quantity: "" }]); // reset
      })
      .catch((err) => console.error("Error submitting request:", err));
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-white shadow">
      <h3 className="text-lg font-bold mb-2">Submit Resource Request</h3>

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
        Send Request
      </button>
    </form>
  );
}

export default CampResourceRequestForm;
