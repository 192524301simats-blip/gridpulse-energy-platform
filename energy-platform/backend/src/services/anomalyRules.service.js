/**
 * Configurable operational thresholds for anomaly detection.
 * In a production system these would be loaded per-plant from the database
 * so operators can tune sensitivity without a code deployment.
 */
const THRESHOLDS = {
  GENERATION_WARNING_DEVIATION: 0.15, // 15% below expected output
  GENERATION_CRITICAL_DEVIATION: 0.35, // 35% below expected output
  VIBRATION_WARNING_MMS: 4.5,
  VIBRATION_CRITICAL_MMS: 7.0,
  TEMPERATURE_CRITICAL_C: 85,
  SOC_LOW_WARNING_PCT: 20,
  SOC_LOW_CRITICAL_PCT: 8,
};

/**
 * Evaluate a single telemetry reading against configured rules and
 * return a list of anomalies (zero or more) found in that reading.
 */
function evaluateReading(reading) {
  const anomalies = [];

  if (reading.expectedOutputKw > 0) {
    const deviation = (reading.expectedOutputKw - reading.outputKw) / reading.expectedOutputKw;
    if (deviation >= THRESHOLDS.GENERATION_CRITICAL_DEVIATION) {
      anomalies.push({
        type: "generation_deviation",
        severity: "CRITICAL",
        deviationPct: Math.round(deviation * 100),
        message: `Output is ${Math.round(deviation * 100)}% below expected (${reading.outputKw}kW vs ${reading.expectedOutputKw}kW expected).`,
      });
    } else if (deviation >= THRESHOLDS.GENERATION_WARNING_DEVIATION) {
      anomalies.push({
        type: "generation_deviation",
        severity: "WARNING",
        deviationPct: Math.round(deviation * 100),
        message: `Output is ${Math.round(deviation * 100)}% below expected (${reading.outputKw}kW vs ${reading.expectedOutputKw}kW expected).`,
      });
    }
  }

  if (typeof reading.vibrationMmS === "number") {
    if (reading.vibrationMmS >= THRESHOLDS.VIBRATION_CRITICAL_MMS) {
      anomalies.push({
        type: "equipment_fault",
        severity: "CRITICAL",
        message: `Vibration reading ${reading.vibrationMmS}mm/s exceeds critical limit of ${THRESHOLDS.VIBRATION_CRITICAL_MMS}mm/s.`,
      });
    } else if (reading.vibrationMmS >= THRESHOLDS.VIBRATION_WARNING_MMS) {
      anomalies.push({
        type: "equipment_fault",
        severity: "WARNING",
        message: `Vibration reading ${reading.vibrationMmS}mm/s exceeds warning limit of ${THRESHOLDS.VIBRATION_WARNING_MMS}mm/s.`,
      });
    }
  }

  if (typeof reading.temperatureC === "number" && reading.temperatureC >= THRESHOLDS.TEMPERATURE_CRITICAL_C) {
    anomalies.push({
      type: "equipment_fault",
      severity: "CRITICAL",
      message: `Equipment temperature ${reading.temperatureC}°C exceeds critical limit of ${THRESHOLDS.TEMPERATURE_CRITICAL_C}°C.`,
    });
  }

  if (typeof reading.stateOfChargePct === "number") {
    if (reading.stateOfChargePct <= THRESHOLDS.SOC_LOW_CRITICAL_PCT) {
      anomalies.push({
        type: "storage_anomaly",
        severity: "CRITICAL",
        message: `Battery state of charge critically low at ${reading.stateOfChargePct}%.`,
      });
    } else if (reading.stateOfChargePct <= THRESHOLDS.SOC_LOW_WARNING_PCT) {
      anomalies.push({
        type: "storage_anomaly",
        severity: "WARNING",
        message: `Battery state of charge low at ${reading.stateOfChargePct}%.`,
      });
    }
  }

  return anomalies;
}

module.exports = { evaluateReading, THRESHOLDS };
