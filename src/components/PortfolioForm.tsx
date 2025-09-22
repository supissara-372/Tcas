"use client";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePortfolioStore } from "@/store/portfolioStore";
import { Portfolio } from "@/types/portfolio";
import { v4 as uuidv4 } from "uuid";
import { useState } from "react";

const schema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(1, "กรุณากรอกที่อยู่"),
  phone: z.string().min(10, "เบอร์โทรต้องมีอย่างน้อย 10 หลัก"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  gpa: z.string().regex(/^\d+(\.\d{1,2})?$/, "รูปแบบ GPA ไม่ถูกต้อง"),
  skills: z.string().optional(),
  reason: z.string().optional(),
  major: z.string().optional(),
  university: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function PortfolioForm() {
  const { addPortfolio } = usePortfolioStore();
  const [image, setImage] = useState<string | undefined>();
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const handleImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const onSubmit = (data: FormData) => {
    const newPortfolio: Portfolio = {
      id: uuidv4(),
      ...data,
      gpa: parseFloat(data.gpa),
      image,
    };
    addPortfolio(newPortfolio);
    reset();
    setImage(undefined);
    alert("บันทึกข้อมูลเรียบร้อย!");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-6 bg-white shadow-lg rounded-2xl max-w-lg mx-auto space-y-3">
      <h2 className="text-xl font-bold mb-4">แบบฟอร์ม Portfolio</h2>
      <input placeholder="ชื่อ" {...register("firstName")} className="border p-2 w-full rounded" />
      {errors.firstName && <p className="text-red-500">{errors.firstName.message}</p>}
      <input placeholder="นามสกุล" {...register("lastName")} className="border p-2 w-full rounded" />
      <input placeholder="ที่อยู่" {...register("address")} className="border p-2 w-full rounded" />
      <input placeholder="เบอร์โทรศัพท์" {...register("phone")} className="border p-2 w-full rounded" />
      <input placeholder="โรงเรียน" {...register("school")} className="border p-2 w-full rounded" />
      <input placeholder="GPA" {...register("gpa")} className="border p-2 w-full rounded" />
      <textarea placeholder="ความสามารถพิเศษ" {...register("skills")} className="border p-2 w-full rounded" />
      <textarea placeholder="เหตุผลในการสมัคร" {...register("reason")} className="border p-2 w-full rounded" />
      <input placeholder="สาขาที่เลือก" {...register("major")} className="border p-2 w-full rounded" />
      <input placeholder="มหาวิทยาลัย" {...register("university")} className="border p-2 w-full rounded" />
      <div className="space-y-2">
        <label className="block font-medium">อัพโหลดรูปนักเรียน</label>
        <input type="file" accept="image/*" onChange={handleImage} />
        {image && <img src={image} alt="preview" className="w-32 h-32 object-cover rounded-lg shadow" />}
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">
        บันทึกข้อมูล
      </button>
    </form>
  );
}
