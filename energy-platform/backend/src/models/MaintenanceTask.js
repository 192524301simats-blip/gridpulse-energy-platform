const mongoose = require("mongoose");

const maintenanceTaskSchema = new mongoose.Schema(
  {
    plant: { type: mongoose.Schema.Types.ObjectId, ref: "Plant", required: true },
    asset: { type: mongoose.Schema.Types.ObjectId, ref: "Asset", required: true },
    title: { type: String, required: true, trim: true },
    description: String,
    priority: { type: String, enum: ["low", "medium", "high", "critical"], default: "medium" },
    status: { type: String, enum: ["scheduled", "in_progress", "completed", "overdue"], default: "scheduled" },
    assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    scheduledDate: { type: Date, required: true },
    completedDate: Date,
    notes: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("MaintenanceTask", maintenanceTaskSchema);
