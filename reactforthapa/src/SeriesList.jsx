import React, { useEffect, useState } from "react";

const SeriesList = () => {
  const [seriesData, setSeriesData] = useState([]);

  useEffect(() => {
    fetch("/src/api/seriesdata.json")
      .then((res) => res.json())
      .then((data) => setSeriesData(data));
  }, []);

  if (seriesData.length === 0) {
    return <div>Loading...</div>;
  }

  // Show all series
  return (
    <div>
      {seriesData.map((item) => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
          <img src={item.image} alt={item.title} width="40%" height="40%" />
          <h2>Name: {item.name}</h2>
          <h3>Title: {item.title}</h3>
          <h4>Rating: {item.rating}</h4>
          <h5>Year: {item.year}</h5>
        </div>
      ))}
    </div>
  );
};

export default SeriesList;
