import React, { useState } from "react";
import products from "../data/mockData";

function Top10() {
  const [season, setSeason] = useState("");
  const [min, setMin] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    const res = products
      .filter(p => p.season === season && p.unitsSold > min)
      .slice(0,10);
    setData(res);
  };

  return (
    <div>
      <h2>Top 10 Products</h2>
      <input placeholder="Season" onChange={e => setSeason(e.target.value)} />
      <input placeholder="Min Units Sold" onChange={e => setMin(e.target.value)} />
      <button onClick={filter}>Show</button>

      {data.map((p,i)=>(
        <p key={i}>{p.productName} - {p.unitsSold}</p>
      ))}
    </div>
  );
}

export default Top10;
