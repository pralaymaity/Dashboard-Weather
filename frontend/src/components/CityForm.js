import React, { useState } from "react";
import axios from "axios";

const CityForm = () => {
  const [city, setCity] = useState({
    name: "",
    country: "",
    lat: "",
    lon: "",
  });
  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:9000/api/cities", {
        name: city.name,
        country: city.country,
        coordinates: {
          lat: city.lat,
          lon: city.lon,
        },
      });

      setCity({
        name: "",
        country: "",
        lat: "",
        lon: "",
      });
    } catch (err) {
      console.log("failed to submit the form", err);
    }
  };
  return (
    <div className="cityform-container">
      <form onSubmit={onSubmit} className="city-form">
        <div className="city-form-section">
          <label>
            City:
            <input
              type="text"
              placeholder="city name"
              value={city.name}
              onChange={(e) => {
                setCity({ ...city, name: e.target.value });
              }}
            />
          </label>
        </div>
        <div className="city-form-section">
          <label>
            Country:
            <input
              type="text"
              placeholder="country"
              value={city.country}
              onChange={(e) => {
                setCity({ ...city, country: e.target.value });
              }}
            />
          </label>
        </div>
        <div className="city-form-section">
          <label>
            Latitude:
            <input
              type="text"
              placeholder="latitude"
              value={city.lat}
              onChange={(e) => {
                setCity({ ...city, lat: e.target.value });
              }}
            />
          </label>
        </div>
        <div className="city-form-section">
          <label>
            Longitude:
            <input
              type="text"
              placeholder="longitude"
              value={city.lon}
              onChange={(e) => {
                setCity({ ...city, lon: e.target.value });
              }}
            />
          </label>
        </div>

        <div className="city-form-submit">
          <button type="submit">Click</button>
        </div>
      </form>
    </div>
  );
};

export default CityForm;
