const express = require("express");
const { listTasks, createTask, updateTaskStatus } = require("../controllers/maintenance.controller");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, listTasks);
router.post("/", protect, authorize("admin", "plant_manager", "maintenance_engineer"), createTask);
router.patch("/:id/status", protect, authorize("admin", "maintenance_engineer"), updateTaskStatus);

module.exports = router;
