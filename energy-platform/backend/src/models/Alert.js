const mongoose = require("mongoose");

const alertSchema = new mongoose.Schema(
  {
    plant: { type: mongoose.Schema.Types.ObjectId, ref: "Plant", required: true, index: true },
    asset: { type: mongoose.Schema.Types.ObjectId, ref: "Asset", required: true },
    reading: { type: mongoose.Schema.Types.ObjectId, ref: "Reading" },
    type: {
      type: String,
      enum: ["generation_deviation", "equipment_fault", "storage_anomaly", "weather_risk"],
      required: true,
    },
    severity: { type: String, enum: ["INFO", "WARNING", "CRITICAL"], required: true },
    message: { type: String, required: true },
    deviationPct: Number,
    acknowledged: { type: Boolean, default: false },
    acknowledgedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    acknowledgedAt: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Alert", alertSchema);
