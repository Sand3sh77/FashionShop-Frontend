import React, { useState } from "react";
import axios from "axios";
import { API_URL } from "../config";

const SEASONS = ["Winter", "Autumn", "Summer", "Spring"];

function SeasonSummary() {
  const [season, setSeason] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const calculate = async () => {
    if (!season) {
      alert("Please select a season");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `${API_URL}/seasonSummary/${encodeURIComponent(season)}`
      );

      if (res.data && res.data.length > 0) {
        const data = res.data[0];
        setResult({
          units: data.totalUnitsSold,
          returns: data.totalReturns,
          revenue: data.totalRevenue
        });
      } else {
        setResult({ units: 0, returns: 0, revenue: 0 });
      }
    } catch (err) {
      console.error("Failed to fetch season summary:", err);
      alert("Failed to fetch season summary");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">
        Season Summary
      </h2>

      <div className="space-y-4">
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Select Season</label>
          <select
            value={season}
            onChange={(e) => setSeason(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
          >
            <option value="">Choose Season</option>
            {SEASONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={calculate}
          disabled={loading}
          className={`w-full py-2 text-white font-semibold rounded-md shadow-md transition duration-200 hover:cursor-pointer ${loading ? "bg-sky-300 cursor-not-allowed" : "bg-sky-500 hover:bg-sky-600"
            }`}
        >
          {loading ? "Calculating..." : "Calculate Summary"}
        </button>

        {result && (
          <div className="mt-6 p-4 bg-sky-50 border border-sky-200 rounded-lg shadow-sm space-y-2">
            <p className="text-sky-800">
              <strong>Units Sold:</strong> {result.units}
            </p>
            <p className="text-sky-800">
              <strong>Returns:</strong> {result.returns}
            </p>
            <p className="text-sky-800">
              <strong>Revenue:</strong> {result.revenue}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default SeasonSummary;
