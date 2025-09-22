"use client";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function PortfolioDetail({ id }: { id: string }) {
  const { portfolios } = usePortfolioStore();
  const student = portfolios.find((s) => s.id === id);

  if (!student) return <p>ไม่พบนักศึกษา</p>;

  return (
    <div className="p-6 bg-white rounded-xl shadow-lg space-y-2">
      <h2 className="text-xl font-bold">{student.firstName} {student.lastName}</h2>
      <p>โรงเรียน: {student.school}</p>
      <p>GPA: {student.gpa}</p>
      <p>ที่อยู่: {student.address}</p>
      <p>เบอร์โทร: {student.phone}</p>
      <p>สาขาที่เลือก: {student.major}</p>
      <p>มหาวิทยาลัย: {student.university}</p>
      <p>ความสามารถ: {student.skills}</p>
      <p>เหตุผล: {student.reason}</p>
      {student.image && <img src={student.image} className="w-40 h-40 rounded-lg" />}
    </div>
  );
}
