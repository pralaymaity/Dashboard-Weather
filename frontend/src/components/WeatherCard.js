import axios from "axios";
import React, { useEffect, useState } from "react";

const WeatherCard = () => {
  const [cityList, setCityList] = useState([]);
  //console.log(cityList);

  const [city, setCity] = useState({});
  //console.log(city);

  const [cityInfo, setCityInfo] = useState({});
  console.log(cityInfo);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:9000/api/cities");

    const data = await res?.data?.cities;
    setCityList(data);
  };

  const api_key = "3c91d37cf8ad6c182cbfd40568af491a";

  const onSubmit = async (e) => {
    e.preventDefault();

    const { lat, lon } = city?.coordinates;

    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${api_key}`
    );

    const data = await res?.data;
    setCityInfo(data);

    // console.log(city);
  };

  return (
    <div>
      <p>WeatherCard</p>

      <form onSubmit={onSubmit}>
        <div>
          <select
            name=""
            id=""
            value={city}
            onChange={(e) => {
              setCity(cityList[e.target.value]);

              return null;
            }}
          >
            {cityList.map((city, idx) => {
              return <option key={city.id} value={idx}>{city.name}</option>;
            })}
          </select>
          <button type="submit">CLick</button>
        </div>
      </form>

      <div style={{border:"2px solid black", width:"20%"}}>
        {cityInfo?.main && (
          <div>
            <ul>
              <li>Temparature: {cityInfo?.main?.temp}</li>
            </ul>
          </div>
        )}
        {cityInfo?.weather && (
          <div>
            <ul>
              <li>Description: {cityInfo?.weather[0].description}</li>
            </ul>
          </div>
        )}
        {cityInfo?.main?.humidity && (
          <div>
            <ul>
              <li>Humidity: {cityInfo?.main?.humidity}</li>
            </ul>
          </div>
        )}
        {cityInfo?.wind && (
          <div>
            <ul>
              <li>Speed: {cityInfo?.wind.speed}</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;
