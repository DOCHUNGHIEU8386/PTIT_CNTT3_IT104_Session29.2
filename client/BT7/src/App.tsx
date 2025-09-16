import React from "react";
import StudentManager from "./components/StudentManager";

export default function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>BT7 - Quản lý sinh viên (CRUD + Tìm kiếm + Lọc)</h1>
      <StudentManager />
    </div>
  );
}
