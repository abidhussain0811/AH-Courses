import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore"; // Zustand session triggers
import { FaChartPie, FaVideo, FaFilePdf, FaWrench, FaSignOutAlt, FaUserShield } from "react-icons/fa";
import "../Css/AdminLayout.css";

export default function AdminLayout({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  // Zustand variables extract mapping
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const initializeAuth = useAuthStore((state) => state.initializeAuth); 

  // Auto-refresh state parameters hook
  useEffect(() => {
    if (typeof initializeAuth === "function") {
      initializeAuth(); 
    }
  }, [initializeAuth]);

  const menuItems = [
    { label: "Dashboard", path: "/admin/dashboard", icon: <FaChartPie /> },
    { label: "All Courses", path: "/admin/courses", icon: <FaVideo /> },
    { label: "PDF Page", path: "/admin/pdfs", icon: <FaFilePdf /> },
    { label: "Free Tools", path: "/admin/tools", icon: <FaWrench /> },
  ];

  const handleAdminExitAction = (e) => {
    e.preventDefault();
    const logoutUser = useAuthStore.getState().logoutUser;
    if (typeof logoutUser === "function") {
      logoutUser(); 
    }
    navigate("/login"); 
  };

  const getAdminInitialToken = (fullName) => {
    if (!fullName || typeof fullName !== "string") return "A";
    return fullName.charAt(0).toUpperCase();
  };

  return (
    <div className="admin-layout-root-canvas">
      
      {/* --- SIDEBAR COCKPIT BLOCK (CLEANED TOP BRAND HEADER) --- */}
      <aside className="admin-sidebar-menu">
        <div className="admin-sidebar-brand" onClick={() => navigate("/")} style={{ cursor: "pointer", padding: "25px 20px" }}>
          <h2>AH-Courses <span style={{ letterSpacing: "3px" }}>CONTROL</span></h2>
        </div>

        <nav className="admin-sidebar-nav-links">
          {menuItems.map((item, idx) => {
            const isActive = location.pathname === item.path;
            return (
              <div 
                key={idx} 
                className={`admin-nav-item-node ${isActive ? "active-node" : ""}`}
                onClick={() => navigate(item.path)}
              >
                <span className="admin-nav-icon">{item.icon}</span>
                <span className="admin-nav-label">{item.label}</span>
              </div>
            );
          })}
        </nav>

        <div className="admin-sidebar-footer" onClick={handleAdminExitAction} style={{ cursor: "pointer" }}>
          <FaSignOutAlt style={{ color: "#f56565" }} /> <span style={{ color: "#f56565" }}>Exit Panel</span>
        </div>
      </aside>

      {/* --- RIGHT SIDE CORE VIEW CONTENT CONTAINER --- */}
      <main className="admin-layout-main-viewport">
        
        {/* TOP TOP NAVIGATION WORKSPACE HEADER */}
        <header className="admin-top-meta-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "15px 30px", background: "#0f1222", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ margin: 0, color: "#a0aec0", fontSize: "14px" }}>System Administrator Panel Matrix Workspace</p>
          
          {/* 🔥 FIXED SHIFT: "Admin Root" button ki jagah ab aapka beautiful real-time profile layout card right par shift ho gaya hai */}
          <div className="admin-header-profile-capsule" style={{ display: "flex", alignItems: "center", gap: "14px", background: "rgba(255, 45, 32, 0.04)", border: "1px solid rgba(255, 45, 32, 0.15)", padding: "8px 16px", borderRadius: "10px" }}>
            
            {/* Round Avatar Picture or Fallback Initial text string */}
            <div className="admin-avatar-sphere-frame" style={{ width: "34px", height: "34px", borderRadius: "50%", overflow: "hidden", border: "2px solid #ff2d20", display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#ff2d20", color: "#fff", fontWeight: "bold", fontSize: "14px" }}>
              {isAuthenticated && user?.image ? (
                <img src={user.image} alt={user?.name || "Admin"} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              ) : (
                <div>{getAdminInitialToken(user?.name)}</div>
              )}
            </div>

            {/* Admin textual identity meta descriptions stacks */}
            <div className="admin-meta-text" style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
              <h4 style={{ color: "#ffffff", fontSize: "13px", fontWeight: "bold", margin: 0, display: "flex", alignItems: "center", gap: "6px" }}>
                {user?.name || "Abid Hussain"} 
                <span style={{ background: "#ff2d20", color: "#fff", fontSize: "9px", padding: "2px 6px", borderRadius: "4px", fontWeight: "900", letterSpacing: "0.5px" }}>ROOT</span>
              </h4>
              <span style={{ color: "#718096", fontSize: "11px", marginTop: "1px" }}>{user?.email || "admin@ahcourses.com"}</span>
            </div>

          </div>
        </header>

        <div className="admin-inner-view-workspace">
          {children}
        </div>
      </main>

    </div>
  );
}
