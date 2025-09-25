
// import { Link, Outlet, useLocation } from "react-router-dom";
// import {
//   LayoutDashboard,
//   PlusCircle,
//   Table,
//   Package,
//   Bell,
//   LogOut,
//   UserCircle2,
// } from "lucide-react";

// export default function AdminDashboard() {
//   const location = useLocation();

//   // Dynamic page titles based on route
//   const getPageTitle = () => {
//     if (location.pathname.includes("add-camp")) return "Add Relief Camp";
//     if (location.pathname.includes("view-camps")) return "View Camps";
//     if (location.pathname.includes("resources")) return "Manage Resources";
//     if (location.pathname.includes("alerts")) return "Alerts";
//     return "Dashboard";
//   };

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <aside className="w-64 bg-blue-800 text-white flex flex-col p-4">
//         <h2 className="text-2xl font-bold mb-8">Relief Admin</h2>
//         <nav className="flex-1 space-y-3">
//           <Link to="/admin-dashboard" className="flex items-center gap-2 hover:bg-blue-600 p-2 rounded">
//             <LayoutDashboard size={20} /> Dashboard
//           </Link>
//           <Link to="/admin-dashboard/add-camp" className="flex items-center gap-2 hover:bg-blue-600 p-2 rounded">
//             <PlusCircle size={20} /> Add Camp
//           </Link>
//           <Link to="/admin-dashboard/view-camps" className="flex items-center gap-2 hover:bg-blue-600 p-2 rounded">
//             <Table size={20} /> View Camps
//           </Link>
//           <Link to="/admin-dashboard/resources" className="flex items-center gap-2 hover:bg-blue-600 p-2 rounded">
//             <Package size={20} /> Resources
//           </Link>
//           <Link to="/admin-dashboard/alerts" className="flex items-center gap-2 hover:bg-blue-600 p-2 rounded">
//             <Bell size={20} /> Alerts
//           </Link>
//         </nav>
//       </aside>

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col bg-gray-100">
//         {/* Top Navbar */}
//         <header className="flex items-center justify-between bg-white shadow px-6 py-4">
//           <h1 className="text-xl font-semibold text-gray-700">{getPageTitle()}</h1>
//           <div className="flex items-center gap-4">
//             <UserCircle2 size={28} className="text-gray-600" />
//             <span className="font-medium text-gray-700">Admin</span>
//             <button className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded">
//               <LogOut size={18} /> Logout
//             </button>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 p-6">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// }


// // src/pages/AdminDashboard.jsx
// import { Outlet, useLocation } from "react-router-dom";
// import { LogOut, UserCircle2 } from "lucide-react";
// import AdminSidebar from "../components/AdminSidebar";

// export default function AdminDashboard() {
//   const location = useLocation();

//   const getPageTitle = () => {
//     if (location.pathname.includes("add-camp")) return "Add Relief Camp";
//     if (location.pathname.includes("view-camps")) return "View Camps";
//     if (location.pathname.includes("resources")) return "Manage Resources";
//     if (location.pathname.includes("requests")) return "Requests";
//     if (location.pathname.includes("alerts")) return "Alerts";
//     return "Dashboard";
//   };

//   return (
//     <div className="flex min-h-screen bg-gray-100">
//       {/* Sidebar */}
//       <AdminSidebar />

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col">
//         {/* Top Navbar */}
//         <header className="flex items-center justify-between bg-white shadow px-6 py-4">
//           <h1 className="text-xl font-semibold text-gray-700">{getPageTitle()}</h1>
//           <div className="flex items-center gap-4">
//             <UserCircle2 size={28} className="text-gray-600" />
//             <span className="font-medium text-gray-700">Admin</span>
//             <button className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded">
//               <LogOut size={18} /> Logout
//             </button>
//           </div>
//         </header>

//         {/* Page Content */}
//         <main className="flex-1 p-6">
//           <div className="bg-white p-6 rounded-lg shadow-md">
//             <Outlet />
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// }


// src/pages/AdminDashboard.jsx
import { Outlet, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  PlusCircle,
  Table,
  Package,
  ClipboardList,
  Bell,
  UserCircle2,
  LogOut,
} from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function AdminDashboard() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/admin-dashboard", icon: <LayoutDashboard size={18} /> },
    { name: "Add Camp", path: "/admin-dashboard/add-camp", icon: <PlusCircle size={18} /> },
    { name: "View Camps", path: "/admin-dashboard/view-camps", icon: <Table size={18} /> },
    { name: "Resources", path: "/admin-dashboard/resources", icon: <Package size={18} /> },
    { name: "Requests", path: "/admin-dashboard/resource-requests", icon: <ClipboardList size={18} /> },
    { name: "Alerts", path: "/admin-dashboard/alerts", icon: <Bell size={18} /> },
  ];

  const getPageTitle = () => {
    if (location.pathname.includes("add-camp")) return "Add Relief Camp";
    if (location.pathname.includes("view-camps")) return "View Camps";
    if (location.pathname.includes("resources")) return "Manage Resources";
    if (location.pathname.includes("requests")) return "Requests";
    if (location.pathname.includes("alerts")) return "Alerts";
    return "Dashboard";
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar title="Relief Admin" menuItems={menuItems} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-700">{getPageTitle()}</h1>
          <div className="flex items-center gap-4">
            <UserCircle2 size={28} className="text-gray-600" />
            <span className="font-medium text-gray-700">Admin</span>
            <button className="flex items-center gap-1 bg-red-600 hover:bg-red-700 text-white py-1 px-3 rounded">
              <LogOut size={18} /> Logout
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
