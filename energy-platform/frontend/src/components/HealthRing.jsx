import React from "react";

const TYPE_COLOR = {
  solar_panel_array: "var(--solar)",
  wind_turbine: "var(--wind)",
  hydro_generator: "var(--hydro)",
  battery_bank: "var(--battery)",
  inverter: "var(--hydro)",
};

// Signature visual: a circular "health ring" gauge — the disc motif echoes
// solar panels / turbine hubs and doubles as the at-a-glance status read.
export default function HealthRing({ asset }) {
  const size = 52;
  const stroke = 5;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const score = asset.healthScore ?? 100;
  const offset = circumference * (1 - score / 100);
  const color = TYPE_COLOR[asset.assetType] || "var(--wind)";

  return (
    <div className="health-ring-wrap">
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="#1f2c42" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <div className="health-ring-label">
        <span className="health-ring-name">{asset.name}</span>
        <span className="health-ring-type">{asset.assetType?.replace(/_/g, " ")}</span>
        <span className="health-ring-score" style={{ color }}>{score}% health</span>
      </div>
    </div>
  );
}
