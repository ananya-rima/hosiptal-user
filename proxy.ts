import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export default function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;
  const { pathname } = request.nextUrl;

  // 🔒 যদি token না থাকে → auth page এ redirect
  if (!token && !pathname.startsWith("/auth")) {
    const loginUrl = new URL("/auth/signin", request.url);
    loginUrl.searchParams.set("reason", "auth-required");
    return NextResponse.redirect(loginUrl);
  }

  // 🔁 যদি already logged in → auth page এ যেতে দিবে না
  if (token && pathname.startsWith("/auth")) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard",
    "/doctors",
    "/departments",
    "/diagnostic",
    "/user",
  ],
};