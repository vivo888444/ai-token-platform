import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import ToolPage from "@/pages/ToolPage";
import Login from "@/pages/Login";
import Register from "@/pages/Register";
import { FAQPage, PointsRulesPage, AnnouncementsPage, ContactPage } from "@/pages/GenericPage";

// Admin imports
import AdminLogin from "@/pages/admin/AdminLogin";
import AdminLayout from "@/components/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/AdminDashboard";
import UserManagement from "@/pages/admin/UserManagement";
import ToolManagement from "@/pages/admin/ToolManagement";
import AnnouncementManagement from "@/pages/admin/AnnouncementManagement";
import OrderManagement from "@/pages/admin/OrderManagement";
import AdminSettings from "@/pages/admin/Settings";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Layout><Home /></Layout>} />
        <Route path="/tools/:toolId" element={<Layout><ToolPage /></Layout>} />
        <Route path="/login" element={<Layout><Login /></Layout>} />
        <Route path="/register" element={<Layout><Register /></Layout>} />
        <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
        <Route path="/points-rules" element={<Layout><PointsRulesPage /></Layout>} />
        <Route path="/announcements" element={<Layout><AnnouncementsPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        
        {/* Admin Routes */}
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/dashboard" element={<AdminLayout><AdminDashboard /></AdminLayout>} />
        <Route path="/admin/users" element={<AdminLayout><UserManagement /></AdminLayout>} />
        <Route path="/admin/tools" element={<AdminLayout><ToolManagement /></AdminLayout>} />
        <Route path="/admin/announcements" element={<AdminLayout><AnnouncementManagement /></AdminLayout>} />
        <Route path="/admin/orders" element={<AdminLayout><OrderManagement /></AdminLayout>} />
        <Route path="/admin/settings" element={<AdminLayout><AdminSettings /></AdminLayout>} />
        
        {/* 404 */}
        <Route path="*" element={<Layout><div className="text-white text-center p-12">404 - 页面未找到</div></Layout>} />
      </Routes>
    </Router>
  );
}
