const asyncHandler = require("express-async-handler");
const Asset = require("../models/Asset");

const listAssets = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.plant) filter.plant = req.query.plant;
  const assets = await Asset.find(filter).populate("plant", "name type");
  res.json(assets);
});

const createAsset = asyncHandler(async (req, res) => {
  const asset = await Asset.create(req.body);
  res.status(201).json(asset);
});

const updateAsset = asyncHandler(async (req, res) => {
  const asset = await Asset.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!asset) {
    res.status(404);
    throw new Error("Asset not found");
  }
  res.json(asset);
});

module.exports = { listAssets, createAsset, updateAsset };
