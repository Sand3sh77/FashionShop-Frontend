import React, { useState } from "react";
import products from "../data/mockData";

function RatingFilter() {
  const [season, setSeason] = useState("");
  const [rating, setRating] = useState("");
  const [data, setData] = useState([]);

  const filter = () => {
    const res = products.filter(
      (p) =>
        p.season.toLowerCase() === season.toLowerCase() &&
        p.customerRating >= rating
    );
    setData(res);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">Rating Filter</h2>

      <div className="space-y-5">
        {/* Season Input */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">Season</label>
          <input
            type="text"
            value={season}
            placeholder="Enter season"
            onChange={(e) => setSeason(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent shadow-sm"
          />
        </div>

        {/* Min Rating Input */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">Minimum Rating</label>
          <input
            type="number"
            value={rating}
            placeholder="Enter minimum rating"
            onChange={(e) => setRating(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent shadow-sm"
          />
        </div>

        {/* Filter Button */}
        <button
          onClick={filter}
          className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
        >
          Filter
        </button>
      </div>

      {/* Filtered Data */}
      {data.length > 0 && (
        <div className="mt-6 space-y-3 max-h-96 overflow-y-auto">
          {data.map((p, i) => (
            <div
              key={i}
              className="p-4 border border-sky-200 rounded-md shadow-sm bg-sky-50 text-sky-700 flex justify-between font-medium"
            >
              <span>{p.productName}</span>
              <span>Rating: {p.customerRating}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RatingFilter;

