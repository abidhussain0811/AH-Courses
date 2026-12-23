import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/useAuthStore";
import { FaCloudDownloadAlt, FaLock } from "react-icons/fa";

export default function ProtectedDownloadButton({ targetCloudUrl, label = "Get Download Link" }) {
  const navigate = useNavigate();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleResourceAccess = (e) => {
    e.preventDefault();
    
    if (!isAuthenticated) {
      alert("🔒 Access Restricted! Please register or login to unlock this premium resource download.");
      navigate("/login");
    } else {
      window.open(targetCloudUrl, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <button 
      onClick={handleResourceAccess} 
      className={`resource-gate-action-btn ${!isAuthenticated ? "locked-state" : "unlocked-state"}`}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
        width: "100%",
        padding: "13px 20px",
        borderRadius: "10px",
        fontWeight: "700",
        fontSize: "14px",
        cursor: "pointer",
        border: "none",
        transition: "all 0.25s ease",
        background: isAuthenticated ? "#ff2d20" : "rgba(255, 255, 255, 0.08)",
        color: isAuthenticated ? "#ffffff" : "#a0aec0"
      }}
    >
      {isAuthenticated ? <FaCloudDownloadAlt /> : <FaLock style={{ color: "#ff2d20" }} />}
      <span>{isAuthenticated ? label : "Login to Unlock Link"}</span>
    </button>
  );
}
