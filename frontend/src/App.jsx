import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminDashboard from "./pages/AdminDashboard";
import AddCamp from "./pages/AddCamp";
import ViewCamps from "./pages/ViewCamps";
import AdminResourceRequests from "./pages/AdminResourceRequests";

import UserDashboard from "./pages/UserDashboard";

import CampDashboard from "./pages/CampDashboard"
import NotificationsList from "./pages/NotificationsList";
import NotificationForm from "./pages/NotificationForm";
import CampNotificationLog from "./pages/CampNotificationLog";
import CampResourceRequestForm from "./pages/CampResourceRequestForm";
import CampRequestLog from "./pages/CampRequestLog";




export default function App() {
  const campId = localStorage.getItem("camp_id");
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin-dashboard" element={<AdminDashboard />}>
          <Route path="add-camp" element={<AddCamp />} />
          <Route path="view-camps" element={<ViewCamps />} />
          <Route path="resource-requests" element={<AdminResourceRequests />} />
        </Route>

        
        
        <Route path="/camp-dashboard" element={<CampDashboard campId={campId} />}>
          <Route path="notifications" element={<NotificationsList campId={campId} />}/>
          <Route path="send" element={<NotificationForm campId={campId} />}/>
          <Route path="log" element={<CampNotificationLog campId={campId} />}/>
          <Route path="resource-requests" element={<CampResourceRequestForm campId={campId} />}/>
          <Route path="resource-requestslog" element={<CampRequestLog campId={campId} />}/>
        </Route>
         {/* <Route path="/camp-dashboard" element={<CampDashboard />} /> */}
          
         <Route path="/user-dashboard" element={<UserDashboard />} />
         
      </Routes>
    </Router>
  );
}








