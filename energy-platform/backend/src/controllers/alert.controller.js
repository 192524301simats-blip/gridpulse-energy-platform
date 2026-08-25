const asyncHandler = require("express-async-handler");
const Alert = require("../models/Alert");

const listAlerts = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.plant) filter.plant = req.query.plant;
  if (req.query.severity) filter.severity = req.query.severity;
  if (req.query.acknowledged !== undefined) filter.acknowledged = req.query.acknowledged === "true";
  const alerts = await Alert.find(filter)
    .populate("asset", "name assetType")
    .populate("plant", "name")
    .sort({ createdAt: -1 })
    .limit(200);
  res.json(alerts);
});

const acknowledgeAlert = asyncHandler(async (req, res) => {
  const alert = await Alert.findByIdAndUpdate(
    req.params.id,
    { acknowledged: true, acknowledgedBy: req.user._id, acknowledgedAt: new Date() },
    { new: true }
  );
  if (!alert) {
    res.status(404);
    throw new Error("Alert not found");
  }
  res.json(alert);
});

module.exports = { listAlerts, acknowledgeAlert };
