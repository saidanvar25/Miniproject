// // src/components/AdminSidebar.jsx
// // import { Link, useLocation } from "react-router-dom";
// // import { Home, PlusCircle, List, Package, Bell, LogOut } from "lucide-react";

// // export default function AdminSidebar() {
// //   const location = useLocation();

// //   const menuItems = [
// //     { name: "Dashboard", path: "/admin-dashboard", icon: <Home size={18} /> },
// //     { name: "Add Camp", path: "/admin-dashboard/add-camp", icon: <PlusCircle size={18} /> },
// //     { name: "View Camps", path: "/admin-dashboard/view-camps", icon: <List size={18} /> },
// //     { name: "Resources", path: "/admin-dashboard/resources", icon: <Package size={18} /> },
// //     { name: "Requests", path: "/admin-dashboard/requests", icon: <Package size={18} /> },
// //     { name: "Alerts", path: "/admin-dashboard/alerts", icon: <Bell size={18} /> },
// //   ];

// //   return (
// //     <div className="w-64 h-screen bg-white shadow-md flex flex-col p-4">
// //       {/* Logo */}
// //       <div className="text-2xl font-bold text-blue-600 mb-8">Relief Admin</div>

// //       {/* Menu */}
// //       <nav className="flex flex-col gap-2">
// //         {menuItems.map((item) => (
// //           <Link
// //             key={item.name}
// //             to={item.path}
// //             className={`flex items-center gap-3 px-4 py-2 rounded-lg transition ${
// //               location.pathname === item.path
// //                 ? "bg-blue-100 text-blue-600 font-semibold"
// //                 : "text-gray-600 hover:bg-gray-100"
// //             }`}
// //           >
// //             {item.icon}
// //             {item.name}
// //           </Link>
// //         ))}
// //       </nav>

// //       {/* Bottom */}
// //       <div className="mt-auto">
// //         <button className="flex items-center gap-3 px-4 py-2 rounded-lg text-red-500 hover:bg-red-100 w-full">
// //           <LogOut size={18} /> Logout
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// // src/components/AdminSidebar.jsx
// import { Link } from "react-router-dom";
// import { Home, PlusCircle, List, Package, Bell, ClipboardList, LogOut } from "lucide-react";

// export default function AdminSidebar() {
//   return (
//     <aside className="w-64 bg-white shadow-lg flex flex-col">
//       <div className="p-6 text-2xl font-bold text-blue-600">Relief Admin</div>
//       <nav className="flex-1 px-4 space-y-2">
//         <Link to="/admin-dashboard" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <Home size={18} /> Dashboard
//         </Link>
//         <Link to="/admin-dashboard/add-camp" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <PlusCircle size={18} /> Add Camp
//         </Link>
//         <Link to="/admin-dashboard/view-camps" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <List size={18} /> View Camps
//         </Link>
//         <Link to="/admin-dashboard/resources" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <Package size={18} /> Resources
//         </Link>
//         <Link to="/admin-dashboard/requests" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <ClipboardList size={18} /> Requests
//         </Link>
//         <Link to="/admin-dashboard/alerts" className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50">
//           <Bell size={18} /> Alerts
//         </Link>
//       </nav>
//       <div className="p-4 border-t">
//         <button className="flex items-center gap-2 text-red-500 hover:text-red-600">
//           <LogOut size={18} /> Logout
//         </button>
//       </div>
//     </aside>
//   );
// }


// src/components/AdminSidebar.jsx
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  Table,
  Package,
  ClipboardList,
  Bell,
  LogOut,
} from "lucide-react";

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-6 text-2xl font-bold text-blue-600">Relief Admin</div>

      <nav className="flex-1 px-4 space-y-2">
        <Link
          to="/admin-dashboard"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname === "/admin-dashboard"
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <LayoutDashboard size={18} /> Dashboard
        </Link>
        <Link
          to="/admin-dashboard/add-camp"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname.includes("add-camp")
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <PlusCircle size={18} /> Add Camp
        </Link>
        <Link
          to="/admin-dashboard/view-camps"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname.includes("view-camps")
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <Table size={18} /> View Camps
        </Link>
        <Link
          to="/admin-dashboard/resources"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname.includes("resources")
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <Package size={18} /> Resources
        </Link>
        <Link
          to="/admin-dashboard/requests"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname.includes("requests")
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <ClipboardList size={18} /> Requests
        </Link>
        <Link
          to="/admin-dashboard/alerts"
          className={`flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50 ${
            location.pathname.includes("alerts")
              ? "bg-blue-50 text-blue-600 font-semibold"
              : "text-gray-700"
          }`}
        >
          <Bell size={18} /> Alerts
        </Link>
      </nav>

      <div className="p-4 border-t">
        <button className="flex items-center gap-2 text-red-500 hover:text-red-600">
          <LogOut size={18} /> Logout
        </button>
      </div>
    </aside>
  );
}
