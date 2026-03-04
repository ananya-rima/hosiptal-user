interface registrePayload {
    first_name: string,
    last_name: string,
    email: string,
    address: string,
    password: string,
    confirm_password: string,
    status:boolean,
    message:string
}
interface registerResponse {
    status:boolean,
    message:string,
}
interface otpPayload {
  userId: string;
  otp: string;
}
interface otpResponse {
  status: boolean;
  message: string;
  token?: string;  
}