const Reading = require("../models/Reading");
const Alert = require("../models/Alert");
const MaintenanceTask = require("../models/MaintenanceTask");

/**
 * Build a performance summary for a plant over a date range:
 * total/average output, alert counts by severity, and maintenance status.
 */
async function buildPerformanceReport(plantId, from, to) {
  const dateFilter = { plant: plantId, timestamp: { $gte: from, $lte: to } };

  const [outputAgg, alertCounts, maintenanceCounts] = await Promise.all([
    Reading.aggregate([
      { $match: dateFilter },
      {
        $group: {
          _id: null,
          totalOutputKw: { $sum: "$outputKw" },
          avgOutputKw: { $avg: "$outputKw" },
          readingCount: { $sum: 1 },
        },
      },
    ]),
    Alert.aggregate([
      { $match: { plant: plantId, createdAt: { $gte: from, $lte: to } } },
      { $group: { _id: "$severity", count: { $sum: 1 } } },
    ]),
    MaintenanceTask.aggregate([
      { $match: { plant: plantId, scheduledDate: { $gte: from, $lte: to } } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
  ]);

  return {
    range: { from, to },
    generation: outputAgg[0] || { totalOutputKw: 0, avgOutputKw: 0, readingCount: 0 },
    alertsBySeverity: alertCounts,
    maintenanceByStatus: maintenanceCounts,
  };
}

module.exports = { buildPerformanceReport };
