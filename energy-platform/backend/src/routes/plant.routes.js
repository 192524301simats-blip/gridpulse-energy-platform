const express = require("express");
const { listPlants, getPlant, createPlant, updatePlant, deletePlant } = require("../controllers/plant.controller");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, listPlants);
router.get("/:id", protect, getPlant);
router.post("/", protect, authorize("admin", "plant_manager"), createPlant);
router.put("/:id", protect, authorize("admin", "plant_manager"), updatePlant);
router.delete("/:id", protect, authorize("admin"), deletePlant);

module.exports = router;
