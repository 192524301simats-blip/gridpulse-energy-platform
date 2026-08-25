const Alert = require("../models/Alert");
const { evaluateReading } = require("./anomalyRules.service");

/**
 * Run anomaly rules against a persisted reading and create Alert
 * documents for any rule that fired. Returns the created alerts.
 */
async function raiseAlertsForReading(reading) {
  const anomalies = evaluateReading(reading);
  if (anomalies.length === 0) return [];

  const alerts = await Alert.insertMany(
    anomalies.map((a) => ({
      plant: reading.plant,
      asset: reading.asset,
      reading: reading._id,
      type: a.type,
      severity: a.severity,
      message: a.message,
      deviationPct: a.deviationPct,
    }))
  );

  return alerts;
}

module.exports = { raiseAlertsForReading };
