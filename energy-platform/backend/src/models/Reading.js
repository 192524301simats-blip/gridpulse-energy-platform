const mongoose = require("mongoose");

const readingSchema = new mongoose.Schema(
  {
    plant: { type: mongoose.Schema.Types.ObjectId, ref: "Plant", required: true, index: true },
    asset: { type: mongoose.Schema.Types.ObjectId, ref: "Asset", required: true, index: true },
    timestamp: { type: Date, default: Date.now, index: true },
    outputKw: { type: Number, required: true },
    expectedOutputKw: { type: Number, required: true },
    temperatureC: Number,
    vibrationMmS: Number,
    stateOfChargePct: Number,
    windSpeedMs: Number,
    irradianceWm2: Number,
  },
  { timestamps: true }
);

readingSchema.index({ plant: 1, timestamp: -1 });

module.exports = mongoose.model("Reading", readingSchema);
