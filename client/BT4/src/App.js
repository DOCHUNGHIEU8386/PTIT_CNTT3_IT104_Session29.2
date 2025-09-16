import { useEffect } from "react";
import axios from "axios";

function App() {
  // Hàm lấy toàn bộ sinh viên
  const getAllStudent = async () => {
    try {
      const res = await axios.get("http://localhost:8000/student");
      console.log("Danh sách sinh viên:", res.data);
    } catch (error) {
      console.error("Lỗi khi gọi API:", error);
    }
  };

  useEffect(() => {
    getAllStudent();
  }, []);

  return (
    <div>
      <h1>Bài 4 - Axios API lấy danh sách sinh viên</h1>
      <p>Mở console (F12) để xem danh sách sinh viên.</p>
    </div>
  );
}

export default App;
