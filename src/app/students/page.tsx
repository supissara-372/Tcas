import StudentTable from "../../components/StudentTable";

export default function StudentsPage() {
  return (
    <div className="min-h-screen bg-green-50 p-8">
      <h2 className="text-2xl font-bold mb-4">รายชื่อผู้สมัคร</h2>
      <StudentTable />
    </div>
  );
}
