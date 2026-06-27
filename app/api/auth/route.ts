import { NextRequest, NextResponse } from "next/server";
import { ZodError } from "zod";
import { loginSchema } from "@/lib/schemas/auth.schema";
import { getSession } from "@/lib/session";
import { notifAdminLogin } from "@/lib/emailer";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = loginSchema.parse(body);

    const validUsername = process.env.ADMIN_USERNAME;
    const validPassword = process.env.ADMIN_PASSWORD;

    if (parsed.username !== validUsername || parsed.password !== validPassword) {
      return NextResponse.json({ message: "Invalid username or password" }, { status: 401 });
    }

    const session = await getSession();
    session.isLoggedIn = true;
    session.username = parsed.username;
    await session.save();

    const headersList = req.headers;
    const ip =
      headersList.get("x-forwarded-for")?.split(",")[0].trim() ??
      headersList.get("x-real-ip") ??
      "Unknown";
    await notifAdminLogin(new Date(), ip)

    return NextResponse.json({ message: "Login successful" }, { status: 200 });
  } catch (error) {
    if (error instanceof ZodError) {
      return NextResponse.json(
        { message: "Validation error", errors: error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    console.error("[POST /api/auth]", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}