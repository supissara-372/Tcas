"use client";
import Link from "next/link";
import { usePortfolioStore } from "@/store/portfolioStore";
import { useState } from "react";

export default function PortfolioTable() {
  const { portfolios } = usePortfolioStore();
  const [sortAsc, setSortAsc] = useState(true);

  const sorted = [...portfolios].sort((a, b) =>
    sortAsc ? a.gpa - b.gpa : b.gpa - a.gpa
  );

  return (
    <div className="p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-xl font-bold mb-4">รายชื่อนักศึกษา</h2>
      <button
        onClick={() => setSortAsc(!sortAsc)}
        className="mb-2 px-3 py-1 bg-blue-500 text-white rounded" >
        เรียงตาม GPA {sortAsc ? "⬆️" : "⬇️"}
      </button>
      <table className="w-full border-collapse border text-center">
        <thead className="bg-gray-200">
          <tr>
            <th className="border p-2">ชื่อ</th>
            <th className="border p-2">นามสกุล</th>
            <th className="border p-2">GPA</th>
            <th className="border p-2">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((s) => (
            <tr key={s.id} className="hover:bg-gray-50">
              <td className="border p-2">{s.firstName}</td>
              <td className="border p-2">{s.lastName}</td>
              <td className="border p-2">{s.gpa}</td>
              <td className="border p-2">
                <Link href={`/student/${s.id}`} className="text-blue-600 underline">
                  ดูเพิ่มเติม
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
