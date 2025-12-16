import React, { useState } from "react";
import products from "../data/mockData";

function RatingFilter() {
  const [season, setSeason] = useState("");
  const [rating, setRating] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    setData(products.filter(p =>
      p.season === season && p.customerRating >= rating
    ));
  };

  return (
    <div>
      <h2>Rating Filter</h2>
      <input placeholder="Season" onChange={e => setSeason(e.target.value)} />
      <input placeholder="Min Rating" onChange={e => setRating(e.target.value)} />
      <button onClick={filter}>Filter</button>

      {data.map((p,i)=>(
        <pre key={i}>{JSON.stringify(p,null,2)}</pre>
      ))}
    </div>
  );
}

export default RatingFilter;
