import React, { useState } from "react";
import products from "../data/mockData";

function SeasonSummary() {
  const [season, setSeason] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const filtered = products.filter(p => p.season === season);
    const summary = {
      units: filtered.reduce((a,b)=>a+b.unitsSold,0),
      returns: filtered.reduce((a,b)=>a+b.returns,0),
      revenue: filtered.reduce((a,b)=>a+b.revenue,0)
    };
    setResult(summary);
  };

  return (
    <div>
      <h2>Season Summary</h2>
      <input placeholder="Season" onChange={e => setSeason(e.target.value)} />
      <button onClick={calculate}>Calculate</button>

      {result && (
        <p>
          Units Sold: {result.units} <br/>
          Returns: {result.returns} <br/>
          Revenue: {result.revenue}
        </p>
      )}
    </div>
  );
}

export default SeasonSummary;
