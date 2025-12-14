import React from "react";
import ProductCard from "./ProductCard";
import "./App.css";
const App = () => {
  return (
    <div>
      <h1>product card</h1>
      <ProductCard title={"cars"} price={13900} isAvailable={true} />

      <ProductCard title={"laptops"} price={230000} isAvailable={false} />
      <ProductCard title={"books"} price={504} isAvailable={true} />
    </div>
  );
};

export default App;
