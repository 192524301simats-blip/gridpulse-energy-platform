import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Aggregates raw per-asset readings into a plant-level time series of
// actual vs expected output for the live generation chart.
function aggregateByTimestamp(readings) {
  const buckets = new Map();
  readings.forEach((r) => {
    const key = new Date(r.timestamp).toISOString().slice(0, 13); // hourly bucket
    const entry = buckets.get(key) || { time: key, outputKw: 0, expectedOutputKw: 0 };
    entry.outputKw += r.outputKw;
    entry.expectedOutputKw += r.expectedOutputKw;
    buckets.set(key, entry);
  });
  return Array.from(buckets.values())
    .sort((a, b) => a.time.localeCompare(b.time))
    .map((e) => ({ ...e, label: e.time.slice(11) + ":00" }));
}

export default function GenerationChart({ readings }) {
  const data = aggregateByTimestamp(readings);

  return (
    <div className="panel" style={{ height: 320 }}>
      <div className="panel-title">Generation Output — Actual vs Expected (48h)</div>
      <ResponsiveContainer width="100%" height="85%">
        <AreaChart data={data} margin={{ top: 8, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="actualGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2fd3c6" stopOpacity={0.35} />
              <stop offset="100%" stopColor="#2fd3c6" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="#1f2c42" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#8a97ac", fontSize: 11 }} axisLine={{ stroke: "#22304a" }} tickLine={false} interval={5} />
          <YAxis tick={{ fill: "#8a97ac", fontSize: 11 }} axisLine={false} tickLine={false} width={50} />
          <Tooltip
            contentStyle={{ background: "#111a2b", border: "1px solid #22304a", borderRadius: 8, fontSize: 12 }}
            labelStyle={{ color: "#8a97ac" }}
          />
          <Area type="monotone" dataKey="expectedOutputKw" name="Expected (kW)" stroke="#8a97ac" strokeDasharray="4 3" fill="none" />
          <Area type="monotone" dataKey="outputKw" name="Actual (kW)" stroke="#2fd3c6" fill="url(#actualGradient)" strokeWidth={2} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
