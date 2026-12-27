import { NextResponse } from "next/server";

let students = [
  { id: 1, name: "Rahul", course: "CSE" },
  { id: 2, name: "Aman", course: "IT" },
  { id: 3, name: "Priya", course: "BCA" }
];

export async function GET() {
  return NextResponse.json(students);
}

export async function POST(request) {
  const data = await request.json();

  students.push(data);

  return NextResponse.json({
    message: "Student added successfully",
    students
  });
}

export async function PUT(request) {
  const data = await request.json();

  students = students.map((student) =>
    student.id === data.id ? data : student
  );

  return NextResponse.json({
    message: "Update request completed",
    students
  });
}

export async function DELETE(request) {
  const data = await request.json();

  students = students.filter(
    (student) => student.id !== data.id
  );

  return NextResponse.json({
    message: "Delete request completed",
    students
  });
}