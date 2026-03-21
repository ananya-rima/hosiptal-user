export interface registerPayload {
  first_name: string;
  last_name: string;
  email: string;
  address: string;
  password: string;
  confirm_password: string;
}

// 2. Registration Response (Backend theke ja asbe)
export interface registerResponse {
  status: boolean;
  message: string;
  data?: any;
}

export interface otpPayload {
  userId: string;
  otp: string;
}
export interface otpResponse {
  status: boolean;
  message: string;
  token?: string;
}

export interface ForgotPayload {
  email: string;
}

export interface ForgotResponse {
  status: boolean;
  message: string;
}

export interface ResetPayload {
  id: string;
  token: string;
  data: {
    password: string;
    confirm_password: string;
  };
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
 status: boolean; // any
  message: string;
  data: {
    id: string;
    email: string;
    role: string;
  };
  token: string; 
}