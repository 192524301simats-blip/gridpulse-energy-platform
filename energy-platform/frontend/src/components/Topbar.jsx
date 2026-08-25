import React from "react";

export default function Topbar({ title, subtitle, plants, selectedPlant, onPlantChange }) {
  return (
    <header className="topbar">
      <div>
        <div className="topbar-title">{title}</div>
        {subtitle && <div className="topbar-sub">{subtitle}</div>}
      </div>
      {plants && (
        <select className="plant-select" value={selectedPlant || ""} onChange={(e) => onPlantChange(e.target.value)}>
          {plants.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} · {p.type}
            </option>
          ))}
        </select>
      )}
    </header>
  );
}
