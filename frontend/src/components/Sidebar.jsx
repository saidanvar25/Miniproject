// // src/components/Sidebar.jsx
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { LogOut } from "lucide-react";

// export default function Sidebar({ title, menuItems }) {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     // Clear stored auth info
//     localStorage.removeItem("token");
//     localStorage.removeItem("role");
//     localStorage.removeItem("camp_id");

//     // Redirect to login
//     navigate("/login");
//   };

//   return (
//     <aside className="w-64 bg-white shadow-lg flex flex-col">
//       {/* Title */}
//       <div className="p-6 text-2xl font-bold text-blue-600">{title}</div>

//       {/* Menu */}
//       <nav className="flex-1 px-4 space-y-2">
//         {menuItems.map((item) => (
//           <Link
//             key={item.name}
//             to={item.path}
//             className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
//               location.pathname === item.path ||
//               location.pathname.includes(item.path)
//                 ? "bg-blue-50 text-blue-600 font-semibold"
//                 : "text-gray-700"
//             }`}
//           >
//             {item.icon} {item.name}
//           </Link>
//         ))}
//       </nav>

//       {/* Logout */}
//       <div className="p-4 border-t">
//         <button
//           onClick={handleLogout}
//           className="flex items-center gap-2 text-red-500 hover:text-red-600"
//         >
//           <LogOut size={18} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }


// src/components/Sidebar.jsx
import { Link, useLocation, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";

export default function Sidebar({ title, menuItems }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("camp_id");
    navigate("/login");
  };

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      {/* Title */}
      <div className="p-6 text-2xl font-bold text-blue-600">{title}</div>

      {/* Menu */}
      <nav className="flex-1 px-4 space-y-2">
        {menuItems.map((item) => {
          const isDashboard =
            item.path === "/admin-dashboard" || item.path === "/camp-dashboard";

          const isActive = isDashboard
            ? location.pathname === item.path // exact match for dashboard
            : location.pathname.startsWith(item.path); // partial match for others

          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
                isActive ? "bg-blue-50 text-blue-600 font-semibold" : "text-gray-700"
              }`}
            >
              {/* Clone the icon with color */}
              <span className={isActive ? "text-blue-600" : "text-gray-700"}>
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-red-500 hover:text-red-600"
        >
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}
