"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [students, setStudents] = useState([]);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  // GET: Fetch all students
  const fetchStudents = async () => {
    const res = await fetch("/api/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // POST: Add a new student
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!id || !name || !course) {
      setMessage("Please fill all fields.");
      return;
    }

    const res = await fetch("/api/students", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: Number(id), name, course }),
    });

    const data = await res.json();
    setStudents(data.students);
    setMessage(data.message);
    resetForm();
  };

  // PUT: Update an existing student
  const handleUpdate = async (e) => {
    e.preventDefault();
    if (!id || !name || !course) {
      setMessage("Please fill all fields.");
      return;
    }

    const res = await fetch("/api/students", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: Number(id), name, course }),
    });

    const data = await res.json();
    setStudents(data.students);
    setMessage(data.message);
    resetForm();
  };

  // DELETE: Delete a student by ID
  const handleDelete = async (studentId) => {
    const res = await fetch("/api/students", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: studentId }),
    });

    const data = await res.json();
    setStudents(data.students);
    setMessage(data.message);
  };

  const startEdit = (student) => {
    setId(String(student.id));
    setName(student.name);
    setCourse(student.course);
    setIsEditing(true);
    setMessage("");
  };

  const resetForm = () => {
    setId("");
    setName("");
    setCourse("");
    setIsEditing(false);
  };

  return (
    <main className="min-h-screen bg-slate-100 py-10 px-4 text-slate-800">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              Student Management
            </h1>
            <p className="text-sm text-slate-500">
              Next.js Route Handlers (GET, POST, PUT, DELETE)
            </p>
          </div>
          <a
            href="/api/students"
            target="_blank"
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            View Raw API →
          </a>
        </div>

        {/* Status Message */}
        {message && (
          <div className="bg-blue-50 border border-blue-200 text-blue-800 px-4 py-3 rounded-lg text-sm">
            {message}
          </div>
        )}

        {/* Add / Update Form */}
        <form
          onSubmit={isEditing ? handleUpdate : handleAdd}
          className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 space-y-4"
        >
          <h2 className="text-lg font-semibold text-slate-900">
            {isEditing ? "Update Student" : "Add New Student"}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="number"
              placeholder="Student ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
              disabled={isEditing}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-slate-100"
            />
            <input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="text"
              placeholder="Course (e.g. CSE)"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg cursor-pointer transition"
            >
              {isEditing ? "Update Student" : "Add Student"}
            </button>
            {isEditing && (
              <button
                type="button"
                onClick={resetForm}
                className="bg-slate-200 hover:bg-slate-300 text-slate-700 text-sm font-medium px-4 py-2 rounded-lg cursor-pointer transition"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        {/* Students Table */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">
              Students List ({students.length})
            </h2>
            <button
              onClick={fetchStudents}
              className="text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              Refresh
            </button>
          </div>

          {students.length === 0 ? (
            <p className="p-6 text-center text-sm text-slate-500">
              No students found.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">ID</th>
                    <th className="px-6 py-3 font-medium">Name</th>
                    <th className="px-6 py-3 font-medium">Course</th>
                    <th className="px-6 py-3 font-medium text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {students.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50">
                      <td className="px-6 py-3 font-medium">{student.id}</td>
                      <td className="px-6 py-3">{student.name}</td>
                      <td className="px-6 py-3">{student.course}</td>
                      <td className="px-6 py-3 text-right space-x-2">
                        <button
                          onClick={() => startEdit(student)}
                          className="text-amber-600 hover:text-amber-800 font-medium cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="text-red-600 hover:text-red-800 font-medium cursor-pointer"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
