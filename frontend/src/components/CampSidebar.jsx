// src/components/CampManagerSidebar.jsx
import { Link } from "react-router-dom";
import { Home, Bell, Send, ClipboardList, LogOut } from "lucide-react";

export default function CampManagerSidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg flex flex-col">
      <div className="p-6 text-2xl font-bold text-blue-600">Camp Manager</div>

      <nav className="flex-1 px-4 space-y-2">
        <Link
          to="/camp-dashboard"
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50"
        >
          <Home size={18} /> Dashboard
        </Link>
        <Link
          to="/camp-dashboard/notifications"
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50"
        >
          <Bell size={18} /> Notifications
        </Link>
        <Link
          to="/camp-dashboard/send"
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50"
        >
          <Send size={18} /> Send Update
        </Link>
        <Link
          to="/camp-dashboard/log"
          className="flex items-center gap-2 p-2 rounded-lg hover:bg-blue-50"
        >
          <ClipboardList size={18} /> My Log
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
