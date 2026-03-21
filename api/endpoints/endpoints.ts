export const endpoints = {
  auth: {
    signUp: "/auth/register",
    otp: "/auth/verify_otp",
    signIn: "/auth/login",
    refreshToken: "/refresh-token",
    resendOtp: "/auth/resend-otp",
    resetLink: "/auth/resetlink",
    resetPassword: (id: string, token: string) => `/reset-password/${id}/${token}`,
  },
  user: {
    profile: "/user/profile",
    logout: "/user/logout",
   history: "/user/history",

  },
  doctor: {
    // User-er doctor list 
    list: "/user/doctor/list",
    // Appointment create
    bookAppointment: "/doctor/appointment",
  
  },
  diagnostic:{
    nearby: "/diagnostic/nearby",
  }
};
