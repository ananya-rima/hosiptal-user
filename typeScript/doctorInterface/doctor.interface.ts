// 1. Department Interface (যেহেতু $lookup করে department আনা হচ্ছে)
export interface Department {
  _id: string;
  name: string;
  description?: string;
}

// 2. Doctor Interface (Main)
export interface Doctor {
  _id: string;
  name: string;
  email: string;
  specialization: string; // backend controller এ এই নামেই ম্যাচ করা আছে
  departmentId: string;
  department?: Department; // Aggregate unwind করার পর আসবে
  fees: number;
  phone?: string;
  image?: string;
  availability?: string; // e.g., "Available", "Offline"
  createdAt: string;
  updatedAt: string;
}

// 3. API Response Interface (Pagination এর জন্য)
export interface DoctorListResponse {
  message: string;
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  data: Doctor[]; // এটিই তোমার আসল ডক্টর লিস্ট
}

// 4. Appointment Payload Interface (বুকিং করার সময় যে ডেটা পাঠাতে হবে)
export interface AppointmentPayload {
  doctorId: string;
  userId: string;
  date: string; // ISO format or YYYY-MM-DD
  time: string;
  name: string; // Patient name
  status: "pending" | "approved" | "cancelled";
}

export interface AppointmentResponse {
  status: boolean;
  message: string;
  data?: any; // যদি বুকিং এর পর কোনো আইডি বা ডাটা ব্যাকএন্ড পাঠায়
}
