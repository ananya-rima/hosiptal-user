
export interface Department {
  _id: string;
  name: string;
  description?: string;
}


export interface Doctor {
  _id: string;
  name: string;
  email: string;
  specialization: string; 
  departmentId: string;
  department?: Department; 
  fees: number;
  phone?: string;
  image?: string;
  availability?: string; 
  createdAt: string;
  updatedAt: string;
}


export interface DoctorListResponse {
  message: string;
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  data: Doctor[]; 
}


export interface AppointmentPayload {
  doctorId: string;
  userId: string;
  date: string; 
  time: string;
  name: string; 
  status: "pending" | "approved" | "cancelled";
}

export interface AppointmentResponse {
  status: boolean;
  message: string;
  data?: any; 
}
