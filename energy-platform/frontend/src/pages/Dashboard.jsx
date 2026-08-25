import React, { useEffect, useState, useCallback } from "react";
import client from "../api/client";
import Topbar from "../components/Topbar";
import MetricCard from "../components/MetricCard";
import HealthRing from "../components/HealthRing";
import GenerationChart from "../components/GenerationChart";
import AlertFeed from "../components/AlertFeed";

export default function Dashboard() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState("");
  const [assets, setAssets] = useState([]);
  const [readings, setReadings] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.get("/plants").then(({ data }) => {
      setPlants(data);
      if (data.length) setSelectedPlant(data[0]._id);
    });
  }, []);

  const loadPlantData = useCallback(async (plantId) => {
    if (!plantId) return;
    setLoading(true);
    const [assetsRes, readingsRes, alertsRes] = await Promise.all([
      client.get(`/assets?plant=${plantId}`),
      client.get(`/readings/plant/${plantId}?limit=400`),
      client.get(`/alerts?plant=${plantId}&acknowledged=false`),
    ]);
    setAssets(assetsRes.data);
    setReadings(readingsRes.data);
    setAlerts(alertsRes.data);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadPlantData(selectedPlant);
  }, [selectedPlant, loadPlantData]);

  async function handleAcknowledge(alertId) {
    await client.patch(`/alerts/${alertId}/acknowledge`);
    setAlerts((prev) => prev.filter((a) => a._id !== alertId));
  }

  const totalOutput = readings.length
    ? readings.filter((r) => r.timestamp === readings[readings.length - 1]?.timestamp).reduce((s, r) => s + r.outputKw, 0)
    : 0;
  const totalCapacity = assets.reduce((s, a) => s + a.ratedOutputKw, 0);
  const avgHealth = assets.length ? Math.round(assets.reduce((s, a) => s + (a.healthScore ?? 100), 0) / assets.length) : 100;
  const criticalCount = alerts.filter((a) => a.severity === "CRITICAL").length;

  const currentPlant = plants.find((p) => p._id === selectedPlant);

  return (
    <>
      <Topbar
        title="Operations Dashboard"
        subtitle={currentPlant ? `${currentPlant.name} · ${currentPlant.location?.city}, ${currentPlant.location?.state}` : ""}
        plants={plants}
        selectedPlant={selectedPlant}
        onPlantChange={setSelectedPlant}
      />
      <div className="content">
        {loading ? (
          <div style={{ color: "#8a97ac" }}>Loading plant telemetry…</div>
        ) : (
          <>
            <div className="grid grid-kpi" style={{ marginBottom: 18 }}>
              <MetricCard label="Current Output" value={totalOutput.toLocaleString()} unit="kW" />
              <MetricCard label="Rated Capacity" value={totalCapacity.toLocaleString()} unit="kW" />
              <MetricCard label="Avg. Asset Health" value={avgHealth} unit="%" deltaLabel={avgHealth >= 90 ? "Healthy" : "Needs review"} deltaDirection={avgHealth >= 90 ? "up" : "down"} />
              <MetricCard label="Critical Alerts" value={criticalCount} deltaLabel={criticalCount > 0 ? "Action required" : "None active"} deltaDirection={criticalCount > 0 ? "down" : "up"} />
            </div>

            <div className="grid grid-main" style={{ marginBottom: 18 }}>
              <GenerationChart readings={readings} />
              <AlertFeed alerts={alerts} onAcknowledge={handleAcknowledge} />
            </div>

            <div className="panel">
              <div className="panel-title">Asset Health</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 24 }}>
                {assets.map((a) => (
                  <HealthRing key={a._id} asset={a} />
                ))}
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
