const asyncHandler = require("express-async-handler");
const Plant = require("../models/Plant");

const listPlants = asyncHandler(async (req, res) => {
  const plants = await Plant.find().sort({ name: 1 });
  res.json(plants);
});

const getPlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findById(req.params.id);
  if (!plant) {
    res.status(404);
    throw new Error("Plant not found");
  }
  res.json(plant);
});

const createPlant = asyncHandler(async (req, res) => {
  const plant = await Plant.create(req.body);
  res.status(201).json(plant);
});

const updatePlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!plant) {
    res.status(404);
    throw new Error("Plant not found");
  }
  res.json(plant);
});

const deletePlant = asyncHandler(async (req, res) => {
  const plant = await Plant.findByIdAndDelete(req.params.id);
  if (!plant) {
    res.status(404);
    throw new Error("Plant not found");
  }
  res.json({ message: "Plant deleted" });
});

module.exports = { listPlants, getPlant, createPlant, updatePlant, deletePlant };
