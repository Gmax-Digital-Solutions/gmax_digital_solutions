import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  if (request.nextUrl.pathname === "/admin/login") {
    return NextResponse.next();
  }

  const secret = process.env.NEXTAUTH_SECRET;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!secret || !adminEmail) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const token = await getToken({ req: request, secret });
  if (
    typeof token?.email !== "string" ||
    token.email.trim().toLowerCase() !== adminEmail
  ) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
