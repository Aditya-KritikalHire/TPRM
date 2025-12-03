import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Rewrite legacy paths containing "(admin)" to the current routes
  if (pathname.startsWith("/(admin)/")) {
    const target = pathname.replace("/(admin)", "");
    const url = req.nextUrl.clone();
    url.pathname = target || "/";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/(admin)/:path*"],
};
