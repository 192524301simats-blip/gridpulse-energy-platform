const express = require("express");
const { getPerformanceReport } = require("../controllers/report.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/plant/:plantId", protect, getPerformanceReport);

module.exports = router;
