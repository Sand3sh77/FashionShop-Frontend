import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Home() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const headers = [
    "productCategory",
    "productName",
    "unitsSold",
    "returns",
    "revenue",
    "customerRating",
    "stockLevel",
    "season",
    "trendScore",
  ];

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://192.168.1.64:5000");
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleEdit = (id) => {
    navigate(`/update/${id}`);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://192.168.1.64:5000/${id}`);
        setProducts(products.filter(p => p._id === id ? false : true));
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
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">
        Products Table
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-sky-200 divide-y divide-sky-200">
          <thead className="bg-sky-100">
            <tr>
              <th className="px-4 py-2 text-left font-medium text-sky-800">S/N</th>
              {headers.map((h) => (
                <th key={h} className="px-4 py-2 text-left font-medium text-sky-800 capitalize">
                  {h.replace(/([A-Z])/g, " $1")}
                </th>
              ))}
              <th className="px-4 py-2 text-left font-medium text-sky-800">Actions</th>
            </tr>
          </thead>

          <tbody className="bg-white divide-y divide-sky-200">
            {products.map((p, index) => (
              <tr key={p.id} className="hover:bg-sky-50">
                <td className="px-4 py-2">{index + 1}</td>
                {headers.map((key) => (
                  <td key={key} className="px-4 py-2">{p[key]}</td>
                ))}
                <td className="flex gap-2 px-4 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(p._id)}
                    className="px-3 py-1 bg-yellow-400 hover:bg-yellow-500 text-white rounded-md font-semibold transition duration-200"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p._id)}
                    className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded-md font-semibold transition duration-200"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={headers.length + 2} className="px-4 py-4 text-center text-gray-500">
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Home;
