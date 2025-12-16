import React, { useState } from "react";
import products from "../data/mockData";

function UpdateProduct() {
  const [name, setName] = useState("");
  const [revenue, setRevenue] = useState("");

  const update = () => {
    const p = products.find(p => p.productName === name);
    if (p) {
      p.revenue = revenue;
      alert("Updated (Mock)");
    } else {
      alert("Product not found");
    }
  };

  return (
    <div>
      <h2>Update Product</h2>
      <input placeholder="Product Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Revenue" onChange={e => setRevenue(e.target.value)} />
      <button onClick={update}>Update</button>
    </div>
  );
}

export default UpdateProduct;
