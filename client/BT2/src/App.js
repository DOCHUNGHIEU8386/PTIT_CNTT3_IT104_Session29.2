import { useEffect } from "react";

function App() {
  // Hàm lấy toàn bộ sản phẩm
  const getAllProduct = async () => {
    try {
      const res = await fetch("http://localhost:8000/product");
      const data = await res.json();
      console.log("Danh sách sản phẩm:", data);
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
    }
  };

  useEffect(() => {
    getAllProduct();
  }, []);

  return (
    <div>
      <h1>Bài 2 - Fetch API lấy danh sách sản phẩm</h1>
      <p>Mở console (F12) để xem danh sách sản phẩm.</p>
    </div>
  );
}

export default App;
