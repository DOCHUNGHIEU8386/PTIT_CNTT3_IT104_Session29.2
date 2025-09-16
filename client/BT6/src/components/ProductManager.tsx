import React, { useEffect, useState } from "react";
import axios from "axios";

interface Product {
  id: number;
  name: string;
  price: number;
}

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [editingId, setEditingId] = useState<number | null>(null);

  // Lấy danh sách sản phẩm
  async function fetchProducts() {
    const res = await axios.get("http://localhost:8000/products");
    setProducts(res.data);
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Thêm sản phẩm
  async function addProduct() {
    if (!name || price <= 0) return alert("Vui lòng nhập tên và giá hợp lệ!");
    await axios.post("http://localhost:8000/products", { name, price });
    setName("");
    setPrice(0);
    fetchProducts();
  }

  // Xóa sản phẩm
  async function deleteProduct(id: number) {
    await axios.delete(`http://localhost:8000/products/${id}`);
    fetchProducts();
  }

  // Sửa sản phẩm
  async function updateProduct() {
    if (editingId === null) return;
    await axios.put(`http://localhost:8000/products/${editingId}`, { name, price });
    setEditingId(null);
    setName("");
    setPrice(0);
    fetchProducts();
  }

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <ul>
        {products.map((p) => (
          <li key={p.id}>
            {p.name} - {p.price} VND
            <button onClick={() => deleteProduct(p.id)}> Xóa</button>
            <button
              onClick={() => {
                setEditingId(p.id);
                setName(p.name);
                setPrice(p.price);
              }}
            >
               Sửa
            </button>
          </li>
        ))}
      </ul>

      <h2>{editingId ? "Cập nhật sản phẩm" : "Thêm sản phẩm"}</h2>
      <input
        type="text"
        placeholder="Tên sản phẩm"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Giá"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
      />
      {editingId ? (
        <button onClick={updateProduct}> Lưu</button>
      ) : (
        <button onClick={addProduct}> Thêm</button>
      )}
    </div>
  );
}
