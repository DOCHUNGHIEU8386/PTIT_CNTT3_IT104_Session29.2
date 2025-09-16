import React from "react";
import ProductManager from "./components/ProductManager";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>BT6 - Quản lý sản phẩm (CRUD)</h1>
      <ProductManager />
    </div>
  );
}
