import React, { useState } from "react";
import products from "../data/mockData";

function DeleteProduct() {
  const [name, setName] = useState("");

  const del = () => {
    const index = products.findIndex(p => p.productName === name);
    if (index !== -1) {
      products.splice(index, 1);
      alert(`Product "${name}" deleted (Mock)`);
      setName(""); // clear input after delete
    } else {
      alert("Product not found");
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md border border-gray-200">
      <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">Delete Product</h2>
      <div className="space-y-4">
        <div className="flex flex-col">
          <label className="text-gray-700 font-medium mb-1">Product Name</label>
          <input
            type="text"
            value={name}
            placeholder="Enter product name"
            onChange={e => setName(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-400 focus:border-transparent"
          />
        </div>
        <button
          onClick={del}
          className="w-full py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-md transition duration-200"
        >
          Delete Product
        </button>
      </div>
    </div>
  );
}

export default DeleteProduct;
