import React, { useState } from "react";
import products from "../data/mockData";

function SeasonSummary() {
  const [season, setSeason] = useState("");
  const [result, setResult] = useState(null);

  const calculate = () => {
    const filtered = products.filter(p => p.season.toLowerCase() === season.toLowerCase());
    const summary = {
      units: filtered.reduce((a, b) => a + b.unitsSold, 0),
      returns: filtered.reduce((a, b) => a + b.returns, 0),
      revenue: filtered.reduce((a, b) => a + b.revenue, 0)
    };
    setResult(summary);
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-sky-200">
      <h2 className="text-2xl font-semibold text-sky-800 mb-6 text-center">Season Summary</h2>

      <div className="space-y-4">
        {/* Season input */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Season</label>
          <input
            type="text"
            value={season}
            placeholder="Enter season"
            onChange={e => setSeason(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent"
          />
        </div>

        {/* Calculate button */}
        <button
          onClick={calculate}
          className="w-full py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-md shadow-md transition duration-200"
        >
          Calculate
        </button>

        {/* Result */}
        {result && (
          <div className="mt-6 p-4 bg-sky-50 border border-sky-200 rounded-md shadow-sm text-sky-700 space-y-1">
            <p><strong>Units Sold:</strong> {result.units}</p>
            <p><strong>Returns:</strong> {result.returns}</p>
            <p><strong>Revenue:</strong> {result.revenue}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SeasonSummary;
