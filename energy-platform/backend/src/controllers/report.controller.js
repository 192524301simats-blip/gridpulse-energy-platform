const asyncHandler = require("express-async-handler");
const { buildPerformanceReport } = require("../services/report.service");

const getPerformanceReport = asyncHandler(async (req, res) => {
  const { plantId } = req.params;
  const to = req.query.to ? new Date(req.query.to) : new Date();
  const from = req.query.from ? new Date(req.query.from) : new Date(to.getTime() - 30 * 24 * 60 * 60 * 1000);
  const report = await buildPerformanceReport(plantId, from, to);
  res.json(report);
});

module.exports = { getPerformanceReport };
