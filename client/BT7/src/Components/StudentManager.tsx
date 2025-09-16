import React, { useEffect, useState } from "react";
import axios from "axios";

interface Student {
  id: number;
  name: string;
  age: number;
  grade: string;
}

export default function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(0);
  const [grade, setGrade] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [search, setSearch] = useState("");
  const [filterGrade, setFilterGrade] = useState("");

  // Lấy danh sách sinh viên
  async function fetchStudents() {
    const res = await axios.get("http://localhost:8000/students");
    setStudents(res.data);
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  // Thêm sinh viên
  async function addStudent() {
    if (!name || age <= 0 || !grade) return alert("Vui lòng nhập đầy đủ thông tin!");
    await axios.post("http://localhost:8000/students", { name, age, grade });
    resetForm();
    fetchStudents();
  }

  // Xóa sinh viên
  async function deleteStudent(id: number) {
    await axios.delete(`http://localhost:8000/students/${id}`);
    fetchStudents();
  }

  // Sửa sinh viên
  async function updateStudent() {
    if (editingId === null) return;
    await axios.put(`http://localhost:8000/students/${editingId}`, { name, age, grade });
    setEditingId(null);
    resetForm();
    fetchStudents();
  }

  function resetForm() {
    setName("");
    setAge(0);
    setGrade("");
  }

  // Lọc & tìm kiếm
  const filteredStudents = students.filter((s) => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = filterGrade ? s.grade === filterGrade : true;
    return matchesSearch && matchesGrade;
  });

  return (
    <div>
      <h2>Danh sách sinh viên</h2>

      {/* Bộ lọc và tìm kiếm */}
      <div style={{ marginBottom: "10px" }}>
        <input
          type="text"
          placeholder="Tìm theo tên..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterGrade} onChange={(e) => setFilterGrade(e.target.value)}>
          <option value="">-- Lọc theo lớp --</option>
          <option value="A">Lớp A</option>
          <option value="B">Lớp B</option>
          <option value="C">Lớp C</option>
        </select>
      </div>

      <ul>
        {filteredStudents.map((s) => (
          <li key={s.id}>
            {s.name} - {s.age} tuổi - Lớp {s.grade}
            <button onClick={() => deleteStudent(s.id)}> Xóa</button>
            <button
              onClick={() => {
                setEditingId(s.id);
                setName(s.name);
                setAge(s.age);
                setGrade(s.grade);
              }}
            >
               Sửa
            </button>
          </li>
        ))}
      </ul>

      <h2>{editingId ? "Cập nhật sinh viên" : "Thêm sinh viên"}</h2>
      <input
        type="text"
        placeholder="Tên"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Tuổi"
        value={age}
        onChange={(e) => setAge(Number(e.target.value))}
      />
      <select value={grade} onChange={(e) => setGrade(e.target.value)}>
        <option value="">-- Chọn lớp --</option>
        <option value="A">Lớp A</option>
        <option value="B">Lớp B</option>
        <option value="C">Lớp C</option>
      </select>
      {editingId ? (
        <button onClick={updateStudent}>Lưu</button>
      ) : (
        <button onClick={addStudent}>Thêm</button>
      )}
    </div>
  );
}
