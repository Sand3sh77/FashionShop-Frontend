import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import axios from "axios";
import { Pagination } from "@mantine/core";

function Home() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 100;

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

  // Fetch paginated products from backend
  const fetchProducts = async (page = 1) => {
    setLoading(true);
    try {
      const res = await axios.get(
        `http://192.168.1.64:5000?page=${page}&limit=${itemsPerPage}`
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

  useEffect(() => {
    fetchProducts(currentPage);
  }, [currentPage]);

  const handleEdit = (name) => {
    navigate(`/update/${name}`);
  };

  const handleDelete = async (name) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://192.168.1.64:5000/${name}`);
        fetchProducts(currentPage);
        alert("Product deleted");
      } catch (err) {
        console.error(err);
        alert("Failed to delete product");
      }
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg border border-sky-200 p-6 mt-10">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-sky-700">Products Table</h2>
        <NavLink to="/add">
          <button className="px-4 py-2 bg-sky-600 hover:bg-sky-700 text-white rounded-md font-semibold">
            Add +
          </button>
        </NavLink>
      </div>

      <div className="overflow-x-auto mt-6">
        <table className="min-w-full border border-sky-200 divide-y divide-sky-200">
          <thead className="bg-sky-100">
            <tr>
              <th className="px-4 py-2">S/N</th>
              {headers.map((h) => (
                <th key={h} className="px-4 py-2 capitalize">
                  {h}
                </th>
              ))}
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {products.map((p, index) => (
              <tr key={index} className="hover:bg-sky-50">
                <td className="px-4 py-2">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </td>
                {headers.map((key) => (
                  <td key={key} className="px-4 py-2">
                    {p[key]}
                  </td>
                ))}
                <td className="px-4 py-2 flex gap-2">
                  <button
                    onClick={() => handleEdit(p["Product Name"])}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p["Product Name"])}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {products.length === 0 && (
              <tr>
                <td
                  colSpan={headers.length + 2}
                  className="text-center py-4 text-gray-500"
                >
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-6">
          <Pagination
            value={currentPage}
            onChange={setCurrentPage}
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

export default Home;
