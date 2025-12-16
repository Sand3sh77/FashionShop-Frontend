import React, { useState } from "react";
import products from "../data/mockData";

function Top10() {
  const [season, setSeason] = useState("");
  const [min, setMin] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    const res = products
      .filter(
        (p) => p.season.toLowerCase() === season.toLowerCase() && p.unitsSold > min
      )
      .slice(0, 10);
    setData(res);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-sky-200">
      <h2 className="text-2xl font-semibold text-sky-800 mb-6 text-center">Top 10 Products</h2>

      <div className="space-y-4">
        {/* Season Input */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Season</label>
          <input
            type="text"
            value={season}
            placeholder="Enter season"
            onChange={(e) => setSeason(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
          />
        </div>

        {/* Min Units Sold Input */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Minimum Units Sold</label>
          <input
            type="number"
            value={min}
            placeholder="Enter minimum units sold"
            onChange={(e) => setMin(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
          />
        </div>

        {/* Show Button */}
        <button
          onClick={filter}
          className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-md shadow-md transition duration-200"
        >
          Show Top 10
        </button>
      </div>

      {/* Display Top 10 Products */}
      {data.length > 0 && (
        <div className="mt-6 space-y-3 max-h-96 overflow-y-auto">
          {data.map((p, i) => (
            <div
              key={i}
              className="p-4 border border-sky-200 rounded-md shadow-sm bg-sky-50 text-sky-700 flex justify-between font-medium"
            >
              <span>{p.productName}</span>
              <span>Units Sold: {p.unitsSold}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Top10;
