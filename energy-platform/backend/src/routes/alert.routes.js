const express = require("express");
const { listAlerts, acknowledgeAlert } = require("../controllers/alert.controller");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.get("/", protect, listAlerts);
router.patch("/:id/acknowledge", protect, acknowledgeAlert);

module.exports = router;
