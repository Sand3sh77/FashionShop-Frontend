import axios from "axios";
import React, { useState } from "react";

function AddProduct() {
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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (form["CustomerRating"] < 1 || form.customerRating > 5) {
      alert("Customer Rating must be between 1 and 5");
      return;
    }

    if (form["revenue"] <= 0) {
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
      const resp = await axios.post("http://localhost:5000", form);
      console.log("Response:", resp);
      if (resp.data.status === 200) {
        alert("Product added successfully!");
        setForm({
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
      }
    }
    catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Add New Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Category */}
        <input
          name="Product Category"
          value={form["Product Category"]}
          onChange={handleChange}
          placeholder="Product Category"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Product Name */}
        <input
          name="Product Name"
          value={form["Product Name"]}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Units Sold */}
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

        {/* Returns */}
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

        {/* Revenue (positive float only) */}
        <input
          name="Revenue"
          type="number"
          step="0.01"
          min="0.01"
          value={form.revenue}
          onChange={handleChange}
          placeholder="Revenue"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Customer Rating (1–5 only) */}
        <input
          name="Customer Rating"
          type="number"
          min="1"
          max="5"
          step="1"
          value={form["Customer Rating"]}
          onChange={handleChange}
          placeholder="Customer Rating (1-5)"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Stock Level (positive float) */}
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

        {/* Season (Dropdown) */}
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

        {/* Trend Score (positive float) */}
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
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
