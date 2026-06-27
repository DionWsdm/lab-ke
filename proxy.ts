import { NextRequest, NextResponse } from "next/server";
import { getIronSession } from "iron-session";
import { SessionData, sessionOptions } from "@/lib/session";
import { cookies } from "next/headers";
import { ratelimit } from "@/lib/ratelimit";

const PROTECTED_ROUTES = ["/api/training", "/api/registration"];

const PUBLIC_ROUTES: { path: string; method: string }[] = [
  { path: "/api/training", method: "GET" },
  { path: "/api/registration", method: "POST" },
];

export async function proxy(req: NextRequest) {
  // ── Rate Limiting ──────────────────────────────────────────
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
    req.headers.get("x-real-ip") ??
    "anonymous";

    console.log("IP detected:", ip);

  const { success, limit, remaining, reset } = await ratelimit.limit(ip);

  if (!success) {
    return NextResponse.json(
      {
        message: "Too many requests, please try again later.",
        retryAfter: Math.ceil((reset - Date.now()) / 1000), // detik sampai reset
      },
      {
        status: 429,
        headers: {
          "X-RateLimit-Limit": limit.toString(),
          "X-RateLimit-Remaining": remaining.toString(),
          "X-RateLimit-Reset": reset.toString(),
          "Retry-After": Math.ceil((reset - Date.now()) / 1000).toString(),
        },
      }
    );
  }

  // ── Auth Check ─────────────────────────────────────────────
  const isProtected = PROTECTED_ROUTES.some((route) =>
    req.nextUrl.pathname.startsWith(route)
  );

  if (!isProtected) return NextResponse.next();

  const isPublic = PUBLIC_ROUTES.some(
    ({ path, method }) =>
      req.nextUrl.pathname.startsWith(path) && req.method === method
  );

  if (isPublic) return NextResponse.next();

  const cookieStore = await cookies();
  const session = await getIronSession<SessionData>(cookieStore, sessionOptions);

  if (!session.isLoggedIn) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*"],
};