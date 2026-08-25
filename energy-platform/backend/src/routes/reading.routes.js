const express = require("express");
const { ingestReading, getPlantReadings } = require("../controllers/reading.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, ingestReading);
router.get("/plant/:plantId", protect, getPlantReadings);

module.exports = router;
