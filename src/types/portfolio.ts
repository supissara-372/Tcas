export interface Portfolio {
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
  image?: string; 
  activities?: string[];
  awards?: string[];
  works?: string[];
}
