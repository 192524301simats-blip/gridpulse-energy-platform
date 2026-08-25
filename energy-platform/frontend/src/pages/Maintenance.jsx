import React, { useEffect, useState } from "react";
import client from "../api/client";
import Topbar from "../components/Topbar";
import MaintenanceTable from "../components/MaintenanceTable";

export default function Maintenance() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState("");
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    client.get("/plants").then(({ data }) => {
      setPlants(data);
      if (data.length) setSelectedPlant(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!selectedPlant) return;
    client.get(`/maintenance?plant=${selectedPlant}`).then(({ data }) => setTasks(data));
  }, [selectedPlant]);

  async function handleUpdateStatus(taskId, status) {
    const { data } = await client.patch(`/maintenance/${taskId}/status`, { status });
    setTasks((prev) => prev.map((t) => (t._id === taskId ? data : t)));
  }

  return (
    <>
      <Topbar title="Maintenance" subtitle="Scheduled and in-progress work orders" plants={plants} selectedPlant={selectedPlant} onPlantChange={setSelectedPlant} />
      <div className="content">
        <MaintenanceTable tasks={tasks} onUpdateStatus={handleUpdateStatus} />
      </div>
    </>
  );
}
