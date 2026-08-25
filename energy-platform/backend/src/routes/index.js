const express = require("express");
const authRoutes = require("./auth.routes");
const plantRoutes = require("./plant.routes");
const assetRoutes = require("./asset.routes");
const readingRoutes = require("./reading.routes");
const maintenanceRoutes = require("./maintenance.routes");
const alertRoutes = require("./alert.routes");
const reportRoutes = require("./report.routes");

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/plants", plantRoutes);
router.use("/assets", assetRoutes);
router.use("/readings", readingRoutes);
router.use("/maintenance", maintenanceRoutes);
router.use("/alerts", alertRoutes);
router.use("/reports", reportRoutes);

module.exports = router;
