const express = require("express");
const { listAssets, createAsset, updateAsset } = require("../controllers/asset.controller");
const { protect, authorize } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, listAssets);
router.post("/", protect, authorize("admin", "plant_manager"), createAsset);
router.put("/:id", protect, authorize("admin", "plant_manager", "maintenance_engineer"), updateAsset);

module.exports = router;
