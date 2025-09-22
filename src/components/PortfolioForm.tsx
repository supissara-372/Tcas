"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useStudentStore } from "../store/studentStore";
import { v4 as uuidv4 } from "uuid";

// Schema Zod
const studentSchema = z.object({
  firstName: z.string().min(1, "กรุณากรอกชื่อ"),
  lastName: z.string().min(1, "กรุณากรอกนามสกุล"),
  address: z.string().min(1, "กรุณากรอกที่อยู่"),
  phone: z.string().regex(/^\d{10}$/, "เบอร์โทรต้องเป็นตัวเลข 10 หลัก"),
  school: z.string().min(1, "กรุณากรอกโรงเรียน"),
  gpa: z
    .string()
    .refine(
      (val) => !isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 4,
      "GPA ต้องเป็นตัวเลข 0-4"
    )
    .transform((val) => Number(val)), // แปลงเป็น number
  skills: z.string().optional(),
  reason: z.string().optional(),
  major: z.string().optional(),
  university: z.string().optional(),
});

// Type สำหรับ raw form input
type StudentFormInput = {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: string;
  skills?: string;
  reason?: string;
  major?: string;
  university?: string;
};

export default function PortfolioForm() {
  const addStudent = useStudentStore((state) => state.addStudent);

  const { register, handleSubmit, reset, formState } = useForm<StudentFormInput>({
    resolver: zodResolver(studentSchema),
  });

  const onSubmit = (data: StudentFormInput) => {
    // ใช้ Zod แปลง gpa เป็น number และ validate
    const parsedData = studentSchema.parse(data);
    addStudent({ id: uuidv4(), ...parsedData });
    reset();
    alert("เพิ่ม Portfolio เรียบร้อยแล้ว!");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-2xl mx-auto bg-white p-6 rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-bold mb-4">เพิ่ม Portfolio นักเรียน</h2>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <input {...register("firstName")} placeholder="ชื่อ" className="border p-2 rounded w-full" />
          {formState.errors.firstName && <p className="text-red-500 text-sm">{formState.errors.firstName.message}</p>}
        </div>

        <div>
          <input {...register("lastName")} placeholder="นามสกุล" className="border p-2 rounded w-full" />
          {formState.errors.lastName && <p className="text-red-500 text-sm">{formState.errors.lastName.message}</p>}
        </div>

        <div className="col-span-2">
          <input {...register("address")} placeholder="ที่อยู่" className="border p-2 rounded w-full" />
          {formState.errors.address && <p className="text-red-500 text-sm">{formState.errors.address.message}</p>}
        </div>

        <div>
          <input {...register("phone")} placeholder="เบอร์โทร (10 ตัวเลข)" className="border p-2 rounded w-full" />
          {formState.errors.phone && <p className="text-red-500 text-sm">{formState.errors.phone.message}</p>}
        </div>

        <div>
          <input {...register("school")} placeholder="โรงเรียน" className="border p-2 rounded w-full" />
          {formState.errors.school && <p className="text-red-500 text-sm">{formState.errors.school.message}</p>}
        </div>

        <div>
          <input {...register("gpa")} placeholder="GPA" className="border p-2 rounded w-full" />
          {formState.errors.gpa && <p className="text-red-500 text-sm">{formState.errors.gpa.message}</p>}
        </div>

        <div>
          <input {...register("major")} placeholder="สาขาที่เลือก" className="border p-2 rounded w-full" />
        </div>

        <div>
          <input {...register("university")} placeholder="มหาวิทยาลัย" className="border p-2 rounded w-full" />
        </div>

        <div className="col-span-2">
          <input {...register("skills")} placeholder="ความสามารถพิเศษ" className="border p-2 rounded w-full" />
        </div>

        <div className="col-span-2">
          <input {...register("reason")} placeholder="เหตุผลในการสมัคร" className="border p-2 rounded w-full" />
        </div>
      </div>

      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
        เพิ่ม Portfolio
      </button>
    </form>
  );
}
