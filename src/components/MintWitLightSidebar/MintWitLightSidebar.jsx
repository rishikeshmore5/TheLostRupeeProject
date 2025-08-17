import React, { useState } from "react";
import { FaBookmark, FaHistory, FaMapMarkerAlt, FaCreditCard, FaCog } from "react-icons/fa";

export default function MintWitLightSidebar() {
  const [active, setActive] = useState("Saved");

  const menuItems = [
    { name: "Saved", icon: <FaBookmark /> },
    { name: "Recents", icon: <FaHistory /> },
    { name: "Nearby ATMs", icon: <FaMapMarkerAlt /> },
    { name: "Payments", icon: <FaCreditCard /> },
    { name: "Settings", icon: <FaCog /> },
  ];

  return (
    <aside
      style={{
        background: "#f8f9fa", // light background
        borderRight: "1px solid #ddd",
        width: "250px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Arial, sans-serif",
      }}
    >
      {/* Logo / Title */}
      <div style={{ padding: "1rem", borderBottom: "1px solid #ddd" }}>
        <h2 style={{ fontSize: "1.2rem", fontWeight: "bold", color: "#0a043c" }}>
          MintWit
        </h2>
        <p style={{ fontSize: "0.85rem", color: "#666" }}>Financial Services</p>
      </div>

      {/* Menu */}
      <nav style={{ flexGrow: 1 }}>
        {menuItems.map((item) => (
          <div
            key={item.name}
            onClick={() => setActive(item.name)}
            style={{
              display: "flex",
              alignItems: "center",
              padding: "0.9rem 1rem",
              cursor: "pointer",
              background: active === item.name ? "#e8f5e9" : "transparent", // mint green tint
              color: active === item.name ? "#00c853" : "#333",
              borderLeft: active === item.name ? "4px solid #00c853" : "4px solid transparent",
              transition: "all 0.2s ease",
              fontWeight: active === item.name ? "bold" : "normal",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#f1f1f1")}
            onMouseOut={(e) =>
              (e.currentTarget.style.background =
                active === item.name ? "#e8f5e9" : "transparent")
            }
          >
            <span style={{ fontSize: "1.2rem", marginRight: "1rem" }}>{item.icon}</span>
            {item.name}
          </div>
        ))}
      </nav>

      {/* Footer */}
      <footer
        style={{
          padding: "1rem",
          borderTop: "1px solid #ddd",
          fontSize: "0.8rem",
          color: "#888",
        }}
      >
        © {new Date().getFullYear()} MintWit
      </footer>
    </aside>
  );
}
