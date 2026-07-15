import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// FIXED: Export name must strictly be 'proxy' for Next.js to intercept requests
export async function proxy(request: NextRequest) {
  const sessionToken = request.cookies.get("admin_session")?.value;
  const currentPath = request.nextUrl.pathname;

  if (currentPath.startsWith("/login") || currentPath.startsWith("/api")) {
    return NextResponse.next();
  }

  if (!sessionToken) {
    const fallbackLoginUrl = new URL("/login", request.url);
    return NextResponse.redirect(fallbackLoginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};