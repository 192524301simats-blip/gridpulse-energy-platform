/**
 * Seeds the database with a demo plant, assets, users, and a batch of
 * historical readings so the frontend dashboard has data to render.
 * Run with: npm run seed
 */
require("dotenv").config();
const connectDB = require("../config/db");
const User = require("../models/User");
const Plant = require("../models/Plant");
const Asset = require("../models/Asset");
const Reading = require("../models/Reading");
const { raiseAlertsForReading } = require("../services/alert.service");

async function seed() {
  await connectDB();

  await Promise.all([User.deleteMany({}), Plant.deleteMany({}), Asset.deleteMany({}), Reading.deleteMany({})]);

  const manager = await User.create({
    name: "Priya Raman",
    email: "manager@energyplatform.dev",
    password: "password123",
    role: "plant_manager",
  });
  await User.create({
    name: "Arun Kumar",
    email: "engineer@energyplatform.dev",
    password: "password123",
    role: "maintenance_engineer",
  });

  const solarPlant = await Plant.create({
    name: "Kanchipuram Solar Farm",
    type: "solar",
    location: { city: "Kanchipuram", state: "Tamil Nadu", country: "India", latitude: 12.83, longitude: 79.7 },
    capacityKw: 5000,
    gridConnectionId: "GRID-TN-014",
  });

  const windPlant = await Plant.create({
    name: "Tirunelveli Wind Farm",
    type: "wind",
    location: { city: "Tirunelveli", state: "Tamil Nadu", country: "India", latitude: 8.73, longitude: 77.7 },
    capacityKw: 8000,
    gridConnectionId: "GRID-TN-022",
  });

  const solarAssets = await Asset.insertMany(
    Array.from({ length: 4 }, (_, i) => ({
      plant: solarPlant._id,
      name: `Solar Array ${i + 1}`,
      assetType: "solar_panel_array",
      ratedOutputKw: 1250,
      installedOn: new Date("2023-01-15"),
    }))
  );

  const windAssets = await Asset.insertMany(
    Array.from({ length: 3 }, (_, i) => ({
      plant: windPlant._id,
      name: `Turbine ${i + 1}`,
      assetType: "wind_turbine",
      ratedOutputKw: 2600,
      installedOn: new Date("2022-06-01"),
    }))
  );

  const now = Date.now();
  const readings = [];
  for (let h = 47; h >= 0; h -= 1) {
    const timestamp = new Date(now - h * 60 * 60 * 1000);
    solarAssets.forEach((asset) => {
      const daylightFactor = Math.max(0, Math.sin(((timestamp.getHours() - 6) / 12) * Math.PI));
      const expected = asset.ratedOutputKw * daylightFactor;
      const noise = 1 - Math.random() * 0.1;
      readings.push({
        plant: solarPlant._id,
        asset: asset._id,
        timestamp,
        expectedOutputKw: Math.round(expected),
        outputKw: Math.round(expected * noise),
        temperatureC: 30 + Math.random() * 15,
        irradianceWm2: Math.round(daylightFactor * 950),
      });
    });
    windAssets.forEach((asset) => {
      const expected = asset.ratedOutputKw * (0.4 + Math.random() * 0.3);
      const noise = 1 - Math.random() * 0.12;
      readings.push({
        plant: windPlant._id,
        asset: asset._id,
        timestamp,
        expectedOutputKw: Math.round(expected),
        outputKw: Math.round(expected * noise),
        windSpeedMs: 6 + Math.random() * 5,
        vibrationMmS: 2 + Math.random() * 2,
      });
    });
  }

  // Inject one deliberate anomaly so the alerts feed has data on first load
  readings.push({
    plant: windPlant._id,
    asset: windAssets[0]._id,
    timestamp: new Date(),
    expectedOutputKw: 2000,
    outputKw: 900,
    windSpeedMs: 7,
    vibrationMmS: 8.2,
  });

  const inserted = await Reading.insertMany(readings);
  const lastReading = inserted[inserted.length - 1];
  await raiseAlertsForReading(lastReading);

  console.log("Seed complete:");
  console.log(`  Plants: Kanchipuram Solar Farm (${solarPlant._id}), Tirunelveli Wind Farm (${windPlant._id})`);
  console.log(`  Login as manager: manager@energyplatform.dev / password123`);
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
