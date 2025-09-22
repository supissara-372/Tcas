"use client";
import { useState } from "react";
import { usePortfolioStore } from "@/store/portfolioStore";

export default function ImageUploader() {
  const [preview, setPreview] = useState<string | null>(null);

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-2">
      <label className="block font-medium">อัพโหลดรูปนักเรียน</label>
      <input type="file" accept="image/*" onChange={handleImage} />
      {preview && <img src={preview} alt="preview" className="w-32 h-32 object-cover rounded-lg shadow" />}
    </div>
  );
}
