import React, { useState } from "react";
import products from "../data/mockData";

const SEASONS = ["Winter", "Autumn", "Summer", "Spring"];

function RatingFilter() {
  const [season, setSeason] = useState("");
  const [rating, setRating] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    if (!season) {
      alert("Please select a season");
      return;
    }

    if (rating < 1 || rating > 5) {
      alert("Customer rating must be between 1 and 5");
      return;
    }

    const res = products.filter(
      p =>
        p.season.toLowerCase() === season.toLowerCase() &&
        p.customerRating >= Number(rating)
    );

    setData(res);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">
        Rating Filter
      </h2>

      <div className="space-y-5">
        {/* Season Select */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">
            Select Season
          </label>
          <select
            value={season}
            onChange={e => setSeason(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="">-- Choose Season --</option>
            {SEASONS.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        {/* Rating */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">
            Minimum Customer Rating (1–5)
          </label>
          <input
            type="number"
            value={rating}
            min="1"
            max="5"
            step="1"
            placeholder="Enter rating (1 to 5)"
            onChange={e => setRating(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        {/* Button */}
        <button
          onClick={filter}
          className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
        >
          Apply Filter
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
              <span>{p.productName}</span>
              <span>⭐ {p.customerRating}</span>
            </div>
          ))}
        </div>
      )}

      {data.length === 0 && season && (
        <p className="mt-6 text-center text-gray-500">
          No products match this rating criteria.
        </p>
      )}
    </div>
  );
}

export default RatingFilter;
