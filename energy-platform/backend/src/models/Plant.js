const mongoose = require("mongoose");

const plantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    type: {
      type: String,
      enum: ["solar", "wind", "hydro", "battery_storage", "hybrid"],
      required: true,
    },
    location: {
      city: String,
      state: String,
      country: String,
      latitude: Number,
      longitude: Number,
    },
    capacityKw: { type: Number, required: true, min: 0 },
    gridConnectionId: { type: String, trim: true },
    status: { type: String, enum: ["active", "maintenance", "offline"], default: "active" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Plant", plantSchema);
