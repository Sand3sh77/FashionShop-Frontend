import React, { useEffect, useState } from "react";
import axios from "axios";
import { Pagination } from "@mantine/core";
import { API_URL } from "../config";

const SEASONS = ["Winter", "Autumn", "Summer", "Spring"];

function RatingFilter() {
  const [season, setSeason] = useState("");
  const [minRating, setMinRating] = useState("");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 10;

  const headers = [
    "Product Category",
    "Product Name",
    "Units Sold",
    "Returns",
    "Revenue",
    "Customer Rating",
    "Stock Level",
    "Season",
    "Trend Score",
  ];

  const fetchProducts = async (page = 1) => {
    if (!season) {
      alert("Please select a season");
      return;
    }
    if (!minRating || minRating < 1 || minRating > 5) {
      alert("Minimum rating must be between 1 and 5");
      return;
    }

    setLoading(true);
    try {
      const res = await axios.get(
        `${API_URL}/filter?season=${encodeURIComponent(
          season
        )}&minRating=${minRating}&page=${page}&limit=${itemsPerPage}`
      );

      setProducts(res.data.data);
      setCurrentPage(res.data.meta.currentPage);
      setTotalPages(res.data.meta.totalPages);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (page) => {
    setCurrentPage(page);
    fetchProducts(page);
  }

  return (
    <div className="max-w-7xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">
        Rating Filter
      </h2>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* Season */}
        <div className="flex-1 flex flex-col">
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

        {/* Minimum Rating */}
        <div className="flex-1 flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Minimum Rating (1–5)</label>
          <input
            type="number"
            min="1"
            max="5"
            step="0.1"
            value={minRating}
            onChange={(e) => setMinRating(e.target.value)}
            placeholder="Enter minimum rating"
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
        </div>

        <div className="flex items-end">
          <button
            onClick={() => fetchProducts(1)}
            className="px-6 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-md shadow-md transition duration-200"
          >
            Fetch Products
          </button>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-700 mt-10">Loading...</p>
      ) : products.length > 0 ? (
        <div className="overflow-x-auto">
          <table className="min-w-full border border-sky-200 divide-y divide-sky-200">
            <thead className="bg-sky-100">
              <tr>
                <th className="px-4 py-2">S/N</th>
                {headers.map((h) => (
                  <th key={h} className="px-4 py-2 capitalize">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-sky-200">
              {products.map((p, idx) => (
                <tr key={idx} className="hover:bg-sky-50">
                  <td className="px-4 py-2">
                    {(currentPage - 1) * itemsPerPage + idx + 1}
                  </td>
                  {headers.map((key) => (
                    <td key={key} className="px-4 py-2">
                      {p[key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-6">
          No products match the criteria.
        </p>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <Pagination
            value={currentPage}
            onChange={handleChange}
            total={totalPages}
            siblings={1}
            boundaries={2}
            size="md"
          />
        </div>
      )}
    </div>
  );
}

export default RatingFilter;
