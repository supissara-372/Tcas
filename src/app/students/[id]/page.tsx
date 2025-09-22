"use client";
import { useParams } from "next/navigation";
import PortfolioDetail from "@/components/PortfolioDetail";

export default function StudentDetailPage() {
  const params = useParams();
  const id = params?.id as string;

  return (
    <div className="w-full max-w-3xl">
      <PortfolioDetail id={id} />
    </div>
  );
}
