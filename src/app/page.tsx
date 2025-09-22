import PortfolioForm from "@/components/PortfolioForm";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="w-full max-w-5xl flex flex-col gap-6 items-center ">
      <div className="w-full max-w-2xl bg-green-100 min-h-screen p-6 rounded-2xl shadow-lg p-6 space-y-6">
        <h2 className="text-xl font-semibold text-black text-center">
          เพิ่มข้อมูล Portfolio
        </h2>

        <PortfolioForm />
        <div className="flex justify-center">
          <Link href="/teacher" className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg transition">
            สำหรับอาจารย์
          </Link>
        </div>
      </div>
    </main>
  );
}
