// import { useState } from "react";

// export default function AddCamp() {
//   const [form, setForm] = useState({
//     name: "",
//     location: "",
//     capacity: "",
//     manager_username: "",
//     manager_password: ""
//   });
//   const [message, setMessage] = useState("");

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setMessage("");

//     try {
//       const res = await fetch("http://127.0.0.1:5000/api/camp/add", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(form),
//       });

//       const data = await res.json();
//       if (!res.ok) throw new Error(data.error || "Something went wrong");

//       setMessage("✅ Camp added successfully!");
//     } catch (err) {
//       setMessage("❌ " + err.message);
//     }
//   };

//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100">
//       <div className="bg-white shadow-md rounded-lg p-8 w-full max-w-md">
//         <h2 className="text-2xl font-bold mb-6 text-center">Add New Camp</h2>
//         {message && <p className="mb-4 text-center">{message}</p>}

//         <form onSubmit={handleSubmit} className="space-y-4">
//           <input type="text" name="name" placeholder="Camp Name" value={form.name} onChange={handleChange} required className="w-full p-2 border rounded" />
//           <input type="text" name="location" placeholder="Location" value={form.location} onChange={handleChange} required className="w-full p-2 border rounded" />
//           <input type="number" name="capacity" placeholder="Capacity" value={form.capacity} onChange={handleChange} required className="w-full p-2 border rounded" />
//           <input type="text" name="manager_username" placeholder="Manager Username" value={form.manager_username} onChange={handleChange} required className="w-full p-2 border rounded" />
//           <input type="password" name="manager_password" placeholder="Manager Password" value={form.manager_password} onChange={handleChange} required className="w-full p-2 border rounded" />

//           <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Camp</button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";

export default function AddCamp() {
  const [formData, setFormData] = useState({
    name: "",
    location: "",
    capacity: "",
    manager_username: "",
    manager_password: "",
    manager_email: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/camp/add", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.error || "Something went wrong");
      } else {
        setMessage("Camp and Manager created successfully!");
        setFormData({
          name: "",
          location: "",
          capacity: "",
          manager_username: "",
          manager_password: "",
          manager_email: ""
        });
      }
    } catch (err) {
      setMessage("Failed to connect to server");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto bg-white shadow-md rounded-lg">
      <h2 className="text-xl font-bold mb-4">Add New Camp</h2>
      {message && <p className="mb-2 text-red-500">{message}</p>}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input type="text" name="name" placeholder="Camp Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="number" name="capacity" placeholder="Capacity" value={formData.capacity} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="text" name="manager_username" placeholder="Manager Username" value={formData.manager_username} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="email" name="manager_email" placeholder="Manager Email" value={formData.manager_email} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="password" name="manager_password" placeholder="Manager Password" value={formData.manager_password} onChange={handleChange} required className="w-full p-2 border rounded" />
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded">Add Camp</button>
      </form>
    </div>
  );
}
