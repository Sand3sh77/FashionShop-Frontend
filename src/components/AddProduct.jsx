import React, { useState } from "react";
import products from "../data/mockData";

function AddProduct() {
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
    products.push({ 
      ...form, 
      unitsSold: +form.unitsSold, 
      returns: +form.returns,
      revenue: +form.revenue,
      customerRating: +form.customerRating,
      stockLevel: +form.stockLevel,
      trendScore: +form.trendScore
    });
    alert("Product added (Mock)");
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
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {Object.keys(form).map((key) => (
          <div key={key} className="flex flex-col">
            <label className="text-gray-700 font-medium mb-1 capitalize">{key.replace(/([A-Z])/g, ' $1')}</label>
            <input
              name={key}
              value={form[key]}
              placeholder={key}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent"
              type={["unitsSold","returns","revenue","customerRating","stockLevel","trendScore"].includes(key) ? "number" : "text"}
            />
          </div>
        ))}
        <button 
          type="submit"
          className="w-full py-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-md transition duration-200"
        >
          Add Product
        </button>
      </form>
    </div>
  );
}

export default AddProduct;
