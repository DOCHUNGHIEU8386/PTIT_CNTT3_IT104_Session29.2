import { useEffect } from "react";
import axios from "axios";

function App() {
  // Hàm lấy chi tiết sinh viên theo id
  const getStudentById = async (id) => {
    try {
      const res = await axios.get(`http://localhost:8000/student/${id}`);
      if (res.data) {
        console.log("Chi tiết sinh viên:", res.data);
      } else {
        console.log("Không tìm thấy bản ghi");
      }
    } catch (error) {
      console.error("Không tìm thấy bản ghi hoặc lỗi API:", error.message);
    }
  };

  useEffect(() => {
    getStudentById(1);

    getStudentById(999);
  }, []);

  return (
    <div>
      <h1>Bài 5 - Axios API lấy chi tiết sinh viên theo id</h1>
      <p>Mở console (F12) để xem kết quả.</p>
    </div>
  );
}

export default App;
