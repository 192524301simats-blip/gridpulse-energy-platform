import React, { useEffect, useState } from "react";
import client from "../api/client";
import Topbar from "../components/Topbar";
import HealthRing from "../components/HealthRing";

export default function Assets() {
  const [plants, setPlants] = useState([]);
  const [selectedPlant, setSelectedPlant] = useState("");
  const [assets, setAssets] = useState([]);

  useEffect(() => {
    client.get("/plants").then(({ data }) => {
      setPlants(data);
      if (data.length) setSelectedPlant(data[0]._id);
    });
  }, []);

  useEffect(() => {
    if (!selectedPlant) return;
    client.get(`/assets?plant=${selectedPlant}`).then(({ data }) => setAssets(data));
  }, [selectedPlant]);

  return (
    <>
      <Topbar title="Assets" subtitle="Equipment inventory and health status" plants={plants} selectedPlant={selectedPlant} onPlantChange={setSelectedPlant} />
      <div className="content">
        <div className="panel">
          <div className="panel-title">Registered Assets</div>
          <table>
            <thead>
              <tr>
                <th>Asset</th>
                <th>Type</th>
                <th>Rated Output</th>
                <th>Status</th>
                <th>Health</th>
              </tr>
            </thead>
            <tbody>
              {assets.map((a) => (
                <tr key={a._id}>
                  <td>{a.name}</td>
                  <td style={{ textTransform: "capitalize" }}>{a.assetType.replace(/_/g, " ")}</td>
                  <td>{a.ratedOutputKw} kW</td>
                  <td style={{ textTransform: "capitalize" }}>{a.status}</td>
                  <td style={{ width: 220 }}><HealthRing asset={a} /></td>
                </tr>
              ))}
              {assets.length === 0 && (
                <tr><td colSpan={5} style={{ color: "#58637a" }}>No assets found for this plant.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
