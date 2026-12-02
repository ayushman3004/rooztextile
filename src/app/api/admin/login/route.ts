import { NextRequest, NextResponse } from "next/server";
import {
  authenticateAdmin,
  signToken,
  getAdminSessionFromRequest,
  COOKIE_NAME,
  SESSION_DURATION_MS,
} from "@/lib/admin-auth";
import { rateLimit, readLimitedJson } from "@/lib/request-protection";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  const limited = rateLimit("admin-login", 30, 5 * 60 * 1000);
  if (limited) return limited;
  let body: unknown;
  try { body = await readLimitedJson(request, 4096); }
  catch { return NextResponse.json({ success: false, message: "Invalid request." }, { status: 400 }); }
  try {
    const { email, password } = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;

    if (typeof email !== "string" || typeof password !== "string" || !email || !password || email.length > 254 || password.length > 256) {
      return NextResponse.json(
        { success: false, message: "Email and password are required." },
        { status: 400 }
      );
    }

    const isValid = await authenticateAdmin(email, password);

    if (!isValid) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials. Access denied." },
        { status: 401 }
      );
    }

    const exp = Date.now() + SESSION_DURATION_MS;
    const token = signToken({
      email: email.toLowerCase().trim(),
      role: "admin",
      exp,
    });

    const response = NextResponse.json({
      success: true,
      message: "Admin authenticated successfully.",
      admin: { email: email.toLowerCase().trim() },
    });

    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: Math.floor(SESSION_DURATION_MS / 1000),
    });

    return response;
  } catch (error) {
    console.error("Admin login error:", error);
    return NextResponse.json(
      { success: false, message: "Authentication server error." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const session = getAdminSessionFromRequest(request);
  if (!session) {
    return NextResponse.json(
      { authenticated: false },
      { status: 401 }
    );
  }

  return NextResponse.json({
    authenticated: true,
    admin: { email: session.email },
  });
}
