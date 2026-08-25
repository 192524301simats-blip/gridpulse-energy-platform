import React, { useEffect, useState } from "react";
import client from "../api/client";
import Topbar from "../components/Topbar";
import AlertFeed from "../components/AlertFeed";

export default function Alerts() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState("");
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    client.get("/plants").then(({ data }) => {
      setPlants(data);
      if (data.length) setSelectedPlant(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!selectedPlant) return;
    client.get(`/alerts?plant=${selectedPlant}`).then(({ data }) => setAlerts(data));
  }, [selectedPlant]);

  async function handleAcknowledge(alertId) {
    const { data } = await client.patch(`/alerts/${alertId}/acknowledge`);
    setAlerts((prev) => prev.map((a) => (a._id === alertId ? data : a)));
  }

  return (
    <>
      <Topbar title="Alerts" subtitle="All anomaly and fault notifications" plants={plants} selectedPlant={selectedPlant} onPlantChange={setSelectedPlant} />
      <div className="content">
        <AlertFeed alerts={alerts} onAcknowledge={handleAcknowledge} />
      </div>
    </>
  );
}
