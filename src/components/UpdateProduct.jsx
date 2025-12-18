import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

function UpdateProduct() {
  const { name: productName } = useParams();

  const [form, setForm] = useState({
    "Product Category": "",
    "Product Name": "",
    "Units Sold": "",
    "Returns": "",
    "Revenue": "",
    "Customer Rating": "",
    "Stock Level": "",
    "Season": "",
    "Trend Score": ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (!productName) return;

    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/${encodeURIComponent(productName)}`
        );
        if (res.data) {
          setForm(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch product:", error);
        alert("Failed to fetch product data");
      }
    };

    fetchProduct();
  }, [productName]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (form["Customer Rating"] < 1 || form["Customer Rating"] > 5) {
      alert("Customer Rating must be between 1 and 5");
      return;
    }
    if (form["Revenue"] <= 0) {
      alert("Revenue must be a positive number");
      return;
    }
    if (form["Stock Level"] < 0) {
      alert("Stock Level cannot be negative");
      return;
    }
    if (form["Trend Score"] < 0) {
      alert("Trend Score cannot be negative");
      return;
    }

    try {
      const resp = await axios.put(
        `http://localhost:5000/${encodeURIComponent(productName)}`,
        form
      );
      if (resp.status === 200) {
        alert("Product updated successfully!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to update product");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Update Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="Product Category"
          value={form["Product Category"]}
          onChange={handleChange}
          placeholder="Product Category"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <input
          name="Product Name"
          value={form["Product Name"]}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <input
          name="Units Sold"
          type="number"
          value={form["Units Sold"]}
          onChange={handleChange}
          placeholder="Units Sold"
          className="w-full px-4 py-2 border rounded-md"
          min="0"
          required
        />

        <input
          name="Returns"
          type="number"
          value={form["Returns"]}
          onChange={handleChange}
          placeholder="Returns"
          className="w-full px-4 py-2 border rounded-md"
          min="0"
          required
        />

        <input
          name="Revenue"
          type="number"
          step="0.01"
          min="0.01"
          value={form["Revenue"]}
          onChange={handleChange}
          placeholder="Revenue"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <input
          name="Customer Rating"
          type="number"
          min="1"
          max="5"
          step="0.1"
          value={form["Customer Rating"]}
          onChange={handleChange}
          placeholder="Customer Rating (1-5)"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <input
          name="Stock Level"
          type="number"
          step="0.01"
          min="0"
          value={form["Stock Level"]}
          onChange={handleChange}
          placeholder="Stock Level"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <select
          name="Season"
          value={form["Season"]}
          onChange={handleChange}
          className="w-full px-4 py-2 border rounded-md"
          required
        >
          <option value="">Select Season</option>
          <option value="Winter">Winter</option>
          <option value="Autumn">Autumn</option>
          <option value="Summer">Summer</option>
          <option value="Spring">Spring</option>
        </select>

        <input
          name="Trend Score"
          type="number"
          step="0.01"
          min="0"
          value={form["Trend Score"]}
          onChange={handleChange}
          placeholder="Trend Score"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        <button
          type="submit"
          className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md"
        >
          Update Product
        </button>
      </form>
    </div>
  );
}

export default UpdateProduct;
