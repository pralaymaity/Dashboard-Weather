import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";

const CityList = () => {
  const [cityList, setCityList] = useState([]);
  console.log(cityList);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await axios.get("http://localhost:9000/api/cities");

    const data = await res?.data?.cities;
    setCityList(data);
  };

  const handleDelete = useCallback(async (id) => {
    const res = await axios.delete(`http://localhost:9000/api/cities/${id}`);
    fetchData()
  });

  return (
    <div>
      <p>Welcome to CityList</p>
      <div>
        {cityList.map((list, idx) => {
          return (
            <ul key={list.id}>
              <li>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <p>{list.name}</p>
                  <button
                    style={{ fontSize: "7px", height: "15px", margin: "5px" }}
                    onClick={() => handleDelete(list.id)}
                  >
                    X
                  </button>
                </div>
              </li>
              <li>{list.country}</li>
              <li>{list.coordinates.lat}</li>
              <li>{list.coordinates.lon}</li>
            </ul>
          );
        })}
      </div>
    </div>
  );
};

export default CityList;
