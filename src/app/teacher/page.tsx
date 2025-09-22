"use client";

import Link from "next/link";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function TeacherPage() {
  const portfolios = usePortfolioStore((state) => state.portfolios);

  return (
    <main className="w-full max-w-5xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold text-green-700 text-center">
        รายชื่อนักศึกษา
      </h2>
      <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
        <thead className="bg-green-200">
          <tr>
            <th className="px-4 py-2 border">ชื่อ-นามสกุล</th>
            <th className="px-4 py-2 border">โรงเรียน</th>
            <th className="px-4 py-2 border">GPA</th>
            <th className="px-4 py-2 border">รายละเอียด</th>
          </tr>
        </thead>
        <tbody>
          {portfolios.length === 0 ? (
            <tr>
              <td
                colSpan={4}
                className="text-center py-4 text-gray-500 border" >
                ยังไม่มีข้อมูลนักศึกษา
              </td>
            </tr>
          ) : (
            portfolios.map((student, index) => (
              <tr key={index} className="hover:bg-green-50">
                <td className="px-4 py-2 border">
                  {student.firstName} {student.lastName}
                </td>
                <td className="px-4 py-2 border">{student.school}</td>
                <td className="px-4 py-2 border">{student.gpa}</td>
                <td className="px-4 py-2 border text-center">
                  <Link href={`/teacher/${index}`} className="text-blue-600 hover:underline">
                    ดูรายละเอียด
                  </Link>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="flex justify-center">
        <Link href="/" className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg shadow-lg transition" >
          กลับไปหน้าสมัคร
        </Link>
      </div>
    </main>
  );
}
