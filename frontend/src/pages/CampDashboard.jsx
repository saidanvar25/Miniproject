// // src/pages/CampManagerDashboard.jsx
// import React, { useState } from "react";
// import NotificationForm from "../pages/NotificationForm";
// import NotificationsList from "../pages/NotificationsList";
// import CampNotificationLog from "../pages/CampNotificationLog";

// function CampManagerDashboard({ campId }) {
//   const [activeTab, setActiveTab] = useState("notifications");

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
//         <h2 className="text-xl font-bold mb-6">Camp Manager</h2>
//         <button
//           className={`mb-2 px-4 py-2 rounded ${
//             activeTab === "notifications" ? "bg-blue-500" : "bg-gray-700"
//           }`}
//           onClick={() => setActiveTab("notifications")}
//         >
//           Notifications
//         </button>
//         <button
//           className={`px-4 py-2 rounded ${
//             activeTab === "send" ? "bg-blue-500" : "bg-gray-700"
//           }`}
//           onClick={() => setActiveTab("send")}
//         >
//           Send Update
//         </button>

//         <button
//           className={`px-4 py-2 rounded ${
//             activeTab === "log" ? "bg-blue-500" : "bg-gray-700"
//           }`}
//           onClick={() => setActiveTab("log")}
//         >
//           My Notification Log
//         </button>
//       </aside>

//       {/* Main Content */}
//       <main className="flex-1 p-6 bg-gray-100">
//         {activeTab === "notifications" && <NotificationsList campId={campId} />}
//         {activeTab === "send" && <NotificationForm campId={campId} />}
//         {activeTab === "log" && <CampNotificationLog />}
//       </main>
//     </div>
//   );
// }

// export default CampManagerDashboard;


// // import React, { useEffect, useState } from "react";
// // import NotificationForm from "./NotificationForm";
// // import NotificationsList from "./NotificationsList";

// // function CampManagerDashboard() {
// //   const [campId, setCampId] = useState(null);
// //   const [activeTab, setActiveTab] = useState("notifications");

// //   useEffect(() => {
// //     // Replace with your auth token handling
// //     fetch("http://127.0.0.1:5000/api/camp/my-camp", {
// //       headers: {
// //         Authorization: `Bearer ${localStorage.getItem("token")}`,
// //       },
// //     })
// //       .then((res) => res.json())
// //       .then((data) => {
// //         setCampId(data.id);
// //       })
// //       .catch((err) => console.error("Error fetching camp:", err));
// //   }, []);

// //   if (!campId) return <p>Loading your camp...</p>;

// //   return (
// //     <div className="flex min-h-screen">
// //       {/* Sidebar */}
// //       <aside className="w-64 bg-gray-800 text-white flex flex-col p-4">
// //         <h2 className="text-xl font-bold mb-6">Camp Manager</h2>
// //         <button
// //           className={`mb-2 px-4 py-2 rounded ${
// //             activeTab === "notifications" ? "bg-blue-500" : "bg-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("notifications")}
// //         >
// //           Notifications
// //         </button>
// //         <button
// //           className={`px-4 py-2 rounded ${
// //             activeTab === "send" ? "bg-blue-500" : "bg-gray-700"
// //           }`}
// //           onClick={() => setActiveTab("send")}
// //         >
// //           Send Update
// //         </button>
// //       </aside>

// //       {/* Main Content */}
// //       <main className="flex-1 p-6 bg-gray-100">
// //         {activeTab === "notifications" && <NotificationsList campId={campId} />}
// //         {activeTab === "send" && <NotificationForm campId={campId} />}
// //       </main>
// //     </div>
// //   );
// // }

// // export default CampManagerDashboard;


// // src/pages/CampDashboard.jsx
// import { Outlet, useLocation } from "react-router-dom";
// import { Home, Bell, Send, ClipboardList, LogOut, UserCircle2 } from "lucide-react";
// import CampManagerSidebar from "../components/CampSidebar";

// export default function CampDashboard() {
//   const location = useLocation();

//   // Dynamic page titles based on route
//   const getPageTitle = () => {
//     if (location.pathname.includes("notifications")) return "Notifications";
//     if (location.pathname.includes("send")) return "Send Update";
//     if (location.pathname.includes("log")) return "My Notification Log";
//     return "Dashboard";
//   };

//   return (
//     <div className="flex min-h-screen">
//       {/* Sidebar */}
//       <CampManagerSidebar />

//       {/* Main Content Area */}
//       <div className="flex-1 flex flex-col bg-gray-100">
//         {/* Top Navbar */}
//         <header className="flex items-center justify-between bg-white shadow px-6 py-4">
//           <h1 className="text-xl font-semibold text-gray-700">{getPageTitle()}</h1>
//           <div className="flex items-center gap-4">
//             <UserCircle2 size={28} className="text-gray-600" />
//             <span className="font-medium text-gray-700">Camp Manager</span>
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



// src/pages/CampDashboard.jsx
import { Outlet, useLocation } from "react-router-dom";
import { Home, Bell, Send, ClipboardList, UserCircle2, LogOut } from "lucide-react";
import Sidebar from "../components/Sidebar";

export default function CampDashboard() {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/camp-dashboard", icon: <Home size={18} /> },
    { name: "Notifications", path: "/camp-dashboard/notifications", icon: <Bell size={18} /> },
    { name: "Send Update", path: "/camp-dashboard/send", icon: <Send size={18} /> },
    { name: "My Log", path: "/camp-dashboard/log", icon: <ClipboardList size={18} /> },
    { name: "Request", path: "/camp-dashboard/resource-requests", icon: <ClipboardList size={18} /> },
    { name: "Request log", path: "/camp-dashboard/resource-requestslog", icon: <ClipboardList size={18} /> },
  ];

  const getPageTitle = () => {
    if (location.pathname.includes("notifications")) return "Notifications";
    if (location.pathname.includes("send")) return "Send Update";
    if (location.pathname.includes("log")) return "My Notification Log";
    if (location.pathname.includes("resource-requests")) return "My resource-requests";
    if (location.pathname.includes("resource-requestslog")) return "My resource log";
    return "Dashboard";
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar title="Camp Manager" menuItems={menuItems} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <header className="flex items-center justify-between bg-white shadow px-6 py-4">
          <h1 className="text-xl font-semibold text-gray-700">{getPageTitle()}</h1>
          <div className="flex items-center gap-4">
            <UserCircle2 size={28} className="text-gray-600" />
            <span className="font-medium text-gray-700">Camp Manager</span>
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
