import React, { useState } from "react";
import products from "../data/mockData";

function UpdateProduct() {
  const [name, setName] = useState("");
  const [revenue, setRevenue] = useState("");

  const update = () => {
    const p = products.find(p => p.productName.toLowerCase() === name.toLowerCase());
    if (p) {
      p.revenue = +revenue;
      alert(`Product "${p.productName}" updated successfully (Mock)`);
      setName("");
      setRevenue("");
    } else {
      alert("Product not found");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-sky-200 hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-3xl font-bold text-sky-700 mb-6 text-center">Update Product Revenue</h2>

      <div className="space-y-5">
        {/* Product Name */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">Product Name</label>
          <input
            type="text"
            value={name}
            placeholder="Enter product name"
            onChange={e => setName(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent shadow-sm"
          />
        </div>

        {/* Revenue */}
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-2">Revenue</label>
          <input
            type="number"
            value={revenue}
            placeholder="Enter new revenue"
            onChange={e => setRevenue(e.target.value)}
            className="px-5 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-400 focus:border-transparent shadow-sm"
          />
        </div>

        {/* Update Button */}
        <button
          onClick={update}
          className="w-full py-3 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
        >
          Update Revenue
        </button>
      </div>
    </div>
  );
}

export default UpdateProduct;
