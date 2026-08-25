import React, { useEffect, useState } from "react";
import client from "../api/client";
import Topbar from "../components/Topbar";
import MetricCard from "../components/MetricCard";

export default function Reports() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState("");
  const [report, setReport] = useState(null);

  useEffect(() => {
    client.get("/plants").then(({ data }) => {
      setPlants(data);
      if (data.length) setSelectedPlant(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!selectedPlant) return;
    client.get(`/reports/plant/${selectedPlant}`).then(({ data }) => setReport(data));
  }, [selectedPlant]);

  const severityCount = (sev) => report?.alertsBySeverity?.find((s) => s._id === sev)?.count || 0;
  const statusCount = (status) => report?.maintenanceByStatus?.find((s) => s._id === status)?.count || 0;

  return (
    <>
      <Topbar title="Performance Reports" subtitle="Last 30 days" plants={plants} selectedPlant={selectedPlant} onPlantChange={setSelectedPlant} />
      <div className="content">
        {report && (
          <>
            <div className="grid grid-kpi" style={{ marginBottom: 18 }}>
              <MetricCard label="Total Generation" value={Math.round(report.generation.totalOutputKw).toLocaleString()} unit="kWh" />
              <MetricCard label="Avg Output" value={Math.round(report.generation.avgOutputKw)} unit="kW" />
              <MetricCard label="Readings Logged" value={report.generation.readingCount} />
              <MetricCard label="Critical Alerts" value={severityCount("CRITICAL")} />
            </div>
            <div className="grid grid-main">
              <div className="panel">
                <div className="panel-title">Alerts by Severity</div>
                <table>
                  <tbody>
                    <tr><td>Critical</td><td>{severityCount("CRITICAL")}</td></tr>
                    <tr><td>Warning</td><td>{severityCount("WARNING")}</td></tr>
                    <tr><td>Info</td><td>{severityCount("INFO")}</td></tr>
                  </tbody>
                </table>
              </div>
              <div className="panel">
                <div className="panel-title">Maintenance by Status</div>
                <table>
                  <tbody>
                    <tr><td>Scheduled</td><td>{statusCount("scheduled")}</td></tr>
                    <tr><td>In progress</td><td>{statusCount("in_progress")}</td></tr>
                    <tr><td>Completed</td><td>{statusCount("completed")}</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}
