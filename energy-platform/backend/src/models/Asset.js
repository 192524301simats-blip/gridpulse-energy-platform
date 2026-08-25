const mongoose = require("mongoose");

const assetSchema = new mongoose.Schema(
  {
    plant: { type: mongoose.Schema.Types.ObjectId, ref: "Plant", required: true, index: true },
    name: { type: String, required: true, trim: true },
    assetType: {
      type: String,
      enum: ["solar_panel_array", "wind_turbine", "hydro_generator", "battery_bank", "inverter"],
      required: true,
    },
    ratedOutputKw: { type: Number, required: true, min: 0 },
    installedOn: Date,
    healthScore: { type: Number, min: 0, max: 100, default: 100 },
    status: { type: String, enum: ["operational", "degraded", "faulted", "offline"], default: "operational" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Asset", assetSchema);
