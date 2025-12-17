import React, { useState } from "react";
import products from "../data/mockData";

function UpdateProduct() {
  const [form, setForm] = useState({
    productCategory: "",
    productName: "",
    unitsSold: "",
    returns: "",
    revenue: "",
    customerRating: "",
    stockLevel: "",
    season: "",
    trendScore: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Extra safety validation (JS-level)
    if (form.customerRating < 1 || form.customerRating > 5) {
      alert("Customer Rating must be between 1 and 5");
      return;
    }

    if (form.revenue <= 0) {
      alert("Revenue must be a positive number");
      return;
    }

    if (form.stockLevel < 0) {
      alert("Stock Level cannot be negative");
      return;
    }

    if (form.trendScore < 0) {
      alert("Trend Score cannot be negative");
      return;
    }

    products.push({
      ...form,
      unitsSold: +form.unitsSold,
      returns: +form.returns,
      revenue: parseFloat(form.revenue),
      customerRating: parseInt(form.customerRating),
      stockLevel: parseFloat(form.stockLevel),
      trendScore: parseFloat(form.trendScore)
    });

    alert("Product Updated  (Mock)");

    setForm({
      productCategory: "",
      productName: "",
      unitsSold: "",
      returns: "",
      revenue: "",
      customerRating: "",
      stockLevel: "",
      season: "",
      trendScore: ""
    });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
        Update Product 
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Product Category */}
        <input
          name="productCategory"
          value={form.productCategory}
          onChange={handleChange}
          placeholder="Product Category"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Product Name */}
        <input
          name="productName"
          value={form.productName}
          onChange={handleChange}
          placeholder="Product Name"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Units Sold */}
        <input
          name="unitsSold"
          type="number"
          value={form.unitsSold}
          onChange={handleChange}
          placeholder="Units Sold"
          className="w-full px-4 py-2 border rounded-md"
          min="0"
          required
        />

        {/* Returns */}
        <input
          name="returns"
          type="number"
          value={form.returns}
          onChange={handleChange}
          placeholder="Returns"
          className="w-full px-4 py-2 border rounded-md"
          min="0"
          required
        />

        {/* Revenue (positive float only) */}
        <input
          name="revenue"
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
          name="customerRating"
          type="number"
          min="1"
          max="5"
          step="1"
          value={form.customerRating}
          onChange={handleChange}
          placeholder="Customer Rating (1-5)"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Stock Level (positive float) */}
        <input
          name="stockLevel"
          type="number"
          step="0.01"
          min="0"
          value={form.stockLevel}
          onChange={handleChange}
          placeholder="Stock Level"
          className="w-full px-4 py-2 border rounded-md"
          required
        />

        {/* Season (Dropdown) */}
        <select
          name="season"
          value={form.season}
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
          name="trendScore"
          type="number"
          step="0.01"
          min="0"
          value={form.trendScore}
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
