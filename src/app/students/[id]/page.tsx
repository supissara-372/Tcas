"use client";
import { useStudentStore } from "../../../store/studentStore";
import { useParams } from "next/navigation";

export default function StudentDetailPage() {
  const params = useParams();
  const student = useStudentStore((state) =>
    state.students.find((s) => s.id === params.id)
  );

  if (!student) return <p>ไม่พบข้อมูลนักเรียน</p>;

  return (
    <div className="min-h-screen bg-green-50 p-8">
      <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto space-y-4">
        <h2 className="text-2xl font-bold">{student.firstName} {student.lastName}</h2>
        <p><strong>ที่อยู่:</strong> {student.address}</p>
        <p><strong>เบอร์โทร:</strong> {student.phone}</p>
        <p><strong>โรงเรียน:</strong> {student.school}</p>
        <p><strong>GPA:</strong> {student.gpa}</p>
        <p><strong>ความสามารถพิเศษ:</strong> {student.skills}</p>
        <p><strong>เหตุผลในการสมัคร:</strong> {student.reason}</p>
        <p><strong>สาขาที่เลือก:</strong> {student.major}</p>
        <p><strong>มหาวิทยาลัย:</strong> {student.university}</p>
      </div>
    </div>
  );
}
