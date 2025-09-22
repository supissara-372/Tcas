"use client";
import Link from "next/link";
import { useStudentStore } from "../store/studentStore";
import { useState } from "react";

export default function StudentTable() {
  const students = useStudentStore((state) => state.students);
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...students].sort((a, b) =>
    sortAsc ? a.gpa - b.gpa : b.gpa - a.gpa
  );

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-xl shadow-md">
        <thead className="bg-green-600 text-white">
          <tr>
            <th className="p-2">ชื่อ</th>
            <th className="p-2">นามสกุล</th>
            <th className="p-2 cursor-pointer" onClick={() => setSortAsc(!sortAsc)}>
              GPA {sortAsc ? "↑" : "↓"}
            </th>
            <th className="p-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id} className="border-b hover:bg-green-50">
              <td className="p-2">{s.firstName}</td>
              <td className="p-2">{s.lastName}</td>
              <td className="p-2">{s.gpa}</td>
              <td className="p-2">
                <Link href={`/students/${s.id}`} className="text-blue-600 hover:underline">
                  ดูรายละเอียด
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
