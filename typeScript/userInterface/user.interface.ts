// Profile Data Interface
export interface UserProfileData {
  _id: string;
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  role: string;
  phone?: string;
  is_verified: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// Profile API Response Interface
export interface ProfileResponse {
  status: boolean;
  message: string;
  data: UserProfileData;
}

// History / Appointments (এটি ড্যাশবোর্ডেও ব্যবহার হবে)
export interface UserHistoryItem {
  _id: string;
  name: string;
  date: string;
  time: string;
  status: string;
  doctorId: {
    _id: string;
    name: string;
  };
}

export interface UserHistoryResponse {
  status: boolean;
  message: string;
  totalAppointments: number;
  totalPages: number;
  currentPage: number;
  data: UserHistoryItem[];
}