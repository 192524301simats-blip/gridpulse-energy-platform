import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LINKS = [
  { to: "/", label: "Dashboard", icon: "◱" },
  { to: "/assets", label: "Assets", icon: "◍" },
  { to: "/maintenance", label: "Maintenance", icon: "◈" },
  { to: "/alerts", label: "Alerts", icon: "▲" },
  { to: "/reports", label: "Reports", icon: "▤" },
];

export default function Sidebar() {
  const { user, logout } = useAuth();
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark" />
        <span className="brand-name">GridPulse</span>
      </div>
      {LINKS.map((l) => (
        <NavLink
          key={l.to}
          to={l.to}
          end={l.to === "/"}
          className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
        >
          <span className="nav-icon">{l.icon}</span>
          {l.label}
        </NavLink>
      ))}
      <div className="sidebar-footer">
        <div style={{ color: "#e7ecf3", fontSize: 13, marginBottom: 2 }}>{user?.name}</div>
        <div style={{ textTransform: "capitalize", marginBottom: 10 }}>{user?.role?.replace("_", " ")}</div>
        <button onClick={logout} className="nav-link" style={{ width: "100%", background: "none", border: "1px solid #22304a" }}>
          Sign out
        </button>
      </div>
    </aside>
  );
}
