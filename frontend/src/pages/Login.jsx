// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate,Link } from "react-router-dom";

// export default function Login() {
//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     // try {
//     //   const res = await axios.post("http://127.0.0.1:5000/api/auth/login", {
//     //     username,
//     //     password
//     //   });

//       try {
//       const res = await axios.post(
//   "http://127.0.0.1:5000/api/auth/login",
//   { username, password },
//   { headers: { "Content-Type": "application/json" } }
// );

      

//       localStorage.setItem("token", res.data.access_token);

//       // Redirect based on role
//       if (res.data.role === "admin") navigate("/admin-dashboard");
//       else if (res.data.role === "camp_manager") navigate("/camp-dashboard");
//       else navigate("/user-dashboard");

//     } catch (err) {
      
//       alert(err.response?.data?.error || "Login failed");
//     }
//   };

//   return (
//     <div style={{ width: "300px", margin: "auto" }}>
//       <h2>Login</h2>
//       <form onSubmit={handleLogin}>
//         <input
//           type="text"
//           placeholder="Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />
//         <br />
//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <br />
//         <button type="submit">Login</button>

//         <p className="mt-4 text-center text-sm">
//           Dont have an account?{" "}
//           <Link to="/register" className="text-blue-600 hover:underline">
//            Create one
//           </Link>
//         </p>


//       </form>
//     </div>
//   );
// }


import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://127.0.0.1:5000/api/auth/login",
        { username, password },
        { headers: { "Content-Type": "application/json" } }
      );

      localStorage.setItem("token", res.data.access_token);

      // Redirect based on role
      if (res.data.role === "admin") navigate("/admin-dashboard");
      else if (res.data.role === "camp_manager") navigate("/camp-dashboard");
      else navigate("/user-dashboard");
    } catch (err) {
      alert(err.response?.data?.error || "Login failed");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-md rounded-lg p-8 w-96">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            className="w-full mb-4 px-4 py-2 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full mb-4 px-4 py-2 border rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition duration-200"
          >
            Login
          </button>
        </form>

        <p className="mt-4 text-center text-sm">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 hover:underline">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
