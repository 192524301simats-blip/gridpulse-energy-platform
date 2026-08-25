import React from "react";

export default function MetricCard({ label, value, unit, deltaLabel, deltaDirection }) {
  return (
    <div className="panel metric-card">
      <span className="metric-label">{label}</span>
      <span className="metric-value">
        {value}
        {unit && <span style={{ fontSize: 14, color: "#8a97ac", marginLeft: 4 }}>{unit}</span>}
      </span>
      {deltaLabel && (
        <span className={`metric-delta ${deltaDirection || ""}`}>
          {deltaDirection === "up" ? "▲" : deltaDirection === "down" ? "▼" : ""} {deltaLabel}
        </span>
      )}
    </div>
  );
}
