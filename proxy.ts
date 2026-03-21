// import { NextResponse } from "next/server";
// import type { NextRequest } from "next/server";

// // ১. ফাংশনের নাম অবশ্যই 'proxy' হতে হবে (আগে এটি 'middleware' ছিল)
// export function proxy(request: NextRequest) {
//   const token = request.cookies.get("token")?.value;
//   const { pathname } = request.nextUrl;

//   // ২. যদি টোকেন না থাকে এবং ইউজার /auth ছাড়া অন্য কোথাও যাওয়ার চেষ্টা করে
//   if (!token && !pathname.startsWith("/auth")) {
//     const loginUrl = new URL("/auth/signin", request.url);
//     loginUrl.searchParams.set("reason", "auth-required");
//     return NextResponse.redirect(loginUrl);
//   }

//   // ৩. যদি টোকেন থাকে এবং ইউজার আবার লগইন পেজে যেতে চায়
//   if (token && pathname.startsWith("/auth")) {
//     return NextResponse.redirect(new URL("/dashboard", request.url));
//   }

//   return NextResponse.next();
// }

// // ৪. কনফিগুরেশন (এটি আগের মতোই থাকবে)
// export const config = {
//   matcher: [
//     "/dashboard",
//     "/doctors",
//     "/departments",
//     "/diagnostic",
//     "/user",
//   ],
// };


import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// ১. ফাংশনটিকে 'default' হিসেবে এক্সপোর্ট করুন অথবা নাম 'middleware' রাখুন 
// (Next.js এর স্ট্যান্ডার্ড অনুযায়ী 'middleware' সবচেয়ে ভালো কাজ করে)
export default function middleware(request: NextRequest) {
  // আপনার ম্যানুয়াল টোকেন
  const token = request.cookies.get("token")?.value;
  
  // NextAuth এর টোকেন (গুগল লগইনের জন্য)
  const nextAuthToken = 
    request.cookies.get("next-auth.session-token")?.value || 
    request.cookies.get("__Secure-next-auth.session-token")?.value;

  const { pathname } = request.nextUrl;

  // ২. প্রোটেক্টেড রুট চেক (যদি টোকেন না থাকে)
  if (!token && !nextAuthToken && !pathname.startsWith("/auth")) {
    const loginUrl = new URL("/auth/signin", request.url);
    loginUrl.searchParams.set("reason", "auth-required");
    return NextResponse.redirect(loginUrl);
  }

  // ৩. যদি টোকেন থাকে এবং ইউজার আবার লগইন পেজে যেতে চায়
  if ((token || nextAuthToken) && pathname.startsWith("/auth")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

// ৪. কনফিগুরেশন ঠিক রাখুন
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/doctors/:path*",
    "/departments/:path*",
    "/diagnostic/:path*",
    "/user/:path*",
  ],
};