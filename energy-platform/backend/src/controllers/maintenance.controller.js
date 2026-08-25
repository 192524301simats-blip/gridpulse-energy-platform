const asyncHandler = require("express-async-handler");
const MaintenanceTask = require("../models/MaintenanceTask");

const listTasks = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.plant) filter.plant = req.query.plant;
  if (req.query.status) filter.status = req.query.status;
  const tasks = await MaintenanceTask.find(filter)
    .populate("asset", "name assetType")
    .populate("assignedTo", "name role")
    .sort({ scheduledDate: 1 });
  res.json(tasks);
});

const createTask = asyncHandler(async (req, res) => {
  const task = await MaintenanceTask.create(req.body);
  res.status(201).json(task);
});

const updateTaskStatus = asyncHandler(async (req, res) => {
  const { status, notes } = req.body;
  const update = { status, notes };
  if (status === "completed") update.completedDate = new Date();
  const task = await MaintenanceTask.findByIdAndUpdate(req.params.id, update, { new: true });
  if (!task) {
    res.status(404);
    throw new Error("Maintenance task not found");
  }
  res.json(task);
});

module.exports = { listTasks, createTask, updateTaskStatus };
