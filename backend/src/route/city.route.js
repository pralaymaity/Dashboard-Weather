const express = require("express");

const City = require("../model/city");

const cityRoute = express.Router();

cityRoute.post("/cities", async (req, res) => {
  try {
    const { name, country, coordinates } = req.body;

    const city = await City.create({
      name,
      country,
      coordinates,
    });

    res.status(201).json({ message: "City created", city });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating city" });
  }
});

cityRoute.get("/cities", async (req, res) => {
  try {
    const cities = await City.findAll();

    res.status(200).json({ cities });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error finding city" });
  }
});

cityRoute.delete("/cities/:id", async (req, res) => {
  const cityId = req.params.id;
  const deleteCity = await City.findByPk(cityId);

  await deleteCity.destroy();

  res.json({ message: "city deleted" });
});

module.exports = cityRoute;
