import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-green-600 text-white p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">TCAS69 Portfolio</h1>
        <div className="space-x-6">
          <Link href="/">
            <span className="hover:underline cursor-pointer">เพิ่ม Portfolio</span>
          </Link>
          <Link href="/students">
            <span className="hover:underline cursor-pointer">รายชื่อผู้สมัคร</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}
