import React, { useState } from "react";
import products from "../data/mockData";

const SEASONS = ["Winter", "Autumn", "Summer", "Spring"];

function Top10() {
  const [season, setSeason] = useState("");
  const [min, setMin] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    if (!season) {
      alert("Please select a season");
      return;
    }

    if (min <= 0) {
      alert("Minimum units sold must be a positive number");
      return;
    }

    const res = products
      .filter(
        p =>
          p.season.toLowerCase() === season.toLowerCase() &&
          p.unitsSold > Number(min)
      )
      .slice(0, 10);

    setData(res);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">
        Top 10 Products
      </h2>

      <div className="space-y-4">
        {/* Season Select */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">
            Select Season
          </label>
          <select
            value={season}
            onChange={e => setSeason(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="">-- Choose Season --</option>
            {SEASONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Min Units Sold */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">
            Minimum Units Sold
          </label>
          <input
            type="number"
            value={min}
            min="1"
            step="1"
            placeholder="Enter minimum units sold"
            onChange={e => setMin(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        {/* Button */}
        <button
          onClick={filter}
          className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-md shadow-md transition duration-200"
        >
          Show Top 10
        </button>
      </div>

      {/* Result */}
      {data.length > 0 && (
        <div className="mt-6 space-y-3 max-h-96 overflow-y-auto">
          {data.map((p, i) => (
            <div
              key={i}
              className="p-4 border border-sky-200 rounded-lg bg-sky-50 flex justify-between font-medium text-sky-800"
            >
              <span>{i + 1}. {p.productName}</span>
              <span>{p.unitsSold} units</span>
            </div>
          ))}
        </div>
      )}

      {data.length === 0 && season && (
        <p className="mt-6 text-center text-gray-500">
          No products found for this criteria.
        </p>
      )}
    </div>
  );
}

export default Top10;
