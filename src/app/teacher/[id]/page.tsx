"use client";

import { usePortfolioStore } from "@/store/portfolioStore";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function StudentDetailPage() {
  const { id } = useParams();
  const portfolios = usePortfolioStore((state) => state.portfolios);
  const student = portfolios[Number(id)];

  if (!student) {
    return (
      <main className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 text-center">
        <p className="text-red-500">ไม่พบนักศึกษาคนนี้</p>
        <div className="mt-4 flex gap-4 justify-center">
          <Link href="/teacher" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg">
            กลับไปหน้ารายชื่อ
          </Link>
          <Link href="/" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg">
            กลับไปหน้าสมัคร
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-6 space-y-4">
      <h2 className="text-xl font-semibold text-green-700 text-center">
        รายละเอียดนักศึกษา
      </h2>
      <div className="space-y-2">
        <p><strong>ชื่อ:</strong> {student.firstName} {student.lastName}</p>
        <p><strong>ที่อยู่:</strong> {student.address}</p>
        <p><strong>โทรศัพท์:</strong> {student.phone}</p>
        <p><strong>โรงเรียน:</strong> {student.school}</p>
        <p><strong>GPA:</strong> {student.gpa}</p>
        <p><strong>ความสามารถพิเศษ:</strong> {student.skills}</p>
        <p><strong>เหตุผลในการสมัคร:</strong> {student.reason}</p>
        <p><strong>สาขาที่เลือก:</strong> {student.major}</p>
        <p><strong>มหาวิทยาลัย:</strong> {student.university}</p>
      </div>
      <div className="mt-6 flex gap-4 justify-center">
        <Link href="/teacher" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg" >
          กลับไปหน้ารายชื่อ
        </Link>
        <Link href="/" className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg" >
          กลับไปหน้าสมัคร
        </Link>
      </div>
    </main>
  );
}
