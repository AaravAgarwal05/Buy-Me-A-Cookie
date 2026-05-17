import { NextResponse } from "next/server";

export async function middleware(request) {
  const requestUrl = request.nextUrl.clone();
  const origin = requestUrl.origin;
  const { pathname } = request.nextUrl;

  const allCookies = request.cookies.getAll();
  const accessToken = allCookies.find(c => c.name.includes("access-token"));
  const refreshToken = allCookies.find(c => c.name.includes("refresh-token"));
  const publicPaths = ["/", "/login", "/signup", "/auth/callback"];
  const isPublicPath = publicPaths.includes(pathname) || pathname.startsWith("/auth/");

  if (!accessToken && !isPublicPath) {
    console.log("No token, redirecting to login");
    return NextResponse.redirect(new URL("/login", origin));
  }

  if (accessToken && (pathname === "/login" || pathname === "/signup")) {
    console.log("Has token, redirecting to home");
    return NextResponse.redirect(new URL("/", origin));
  }

  if (accessToken && pathname === "/") {
    console.log("Has token on home, letting page handle redirect");
  }
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};