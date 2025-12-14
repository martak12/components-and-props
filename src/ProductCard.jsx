import React from "react";

function ProductCard({ title, price, isAvailable }) {
  return (
    <div>
      <h2> {title} </h2>
      <p>price : ${price}</p>
      <p>the product is {isAvailable ? "in stock" : "out of stock"}</p>
    </div>
  );
}

export default ProductCard;
