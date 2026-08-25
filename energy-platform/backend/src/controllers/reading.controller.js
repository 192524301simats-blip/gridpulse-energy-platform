const asyncHandler = require("express-async-handler");
const Reading = require("../models/Reading");
const Asset = require("../models/Asset");
const { raiseAlertsForReading } = require("../services/alert.service");

// Ingest a new telemetry reading, run anomaly rules, and raise alerts.
const ingestReading = asyncHandler(async (req, res) => {
  const reading = await Reading.create(req.body);
  const alerts = await raiseAlertsForReading(reading);

  if (alerts.some((a) => a.severity === "CRITICAL")) {
    await Asset.findByIdAndUpdate(reading.asset, { status: "faulted", healthScore: 40 });
  } else if (alerts.some((a) => a.severity === "WARNING")) {
    await Asset.findByIdAndUpdate(reading.asset, { status: "degraded", healthScore: 70 });
  }

  res.status(201).json({ reading, alertsRaised: alerts.length });
});

// Return recent readings for a plant (used to drive the live dashboard chart).
const getPlantReadings = asyncHandler(async (req, res) => {
  const { plantId } = req.params;
  const limit = Math.min(parseInt(req.query.limit, 10) || 100, 1000);
  const readings = await Reading.find({ plant: plantId }).sort({ timestamp: -1 }).limit(limit).lean();
  res.json(readings.reverse());
});

module.exports = { ingestReading, getPlantReadings };
