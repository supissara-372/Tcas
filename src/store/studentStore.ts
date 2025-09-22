import { create } from "zustand";

export type Student = {
  id: string;
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  school: string;
  gpa: number;
  skills?: string;
  reason?: string;
  major?: string;
  university?: string;
  photo?: string;
  activities?: string[];
  awards?: string[];
  projects?: string[];
};

type StudentStore = {
  students: Student[];
  addStudent: (student: Student) => void;
};

export const useStudentStore = create<StudentStore>((set) => ({
  students: [],
  addStudent: (student) =>
    set((state) => ({ students: [...state.students, student] })),
}));
