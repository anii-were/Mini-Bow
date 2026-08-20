import { NextResponse } from "next/server";
import {
  adminEmail,
  authConfigured,
  checkAdminPassword,
  SESSION_COOKIE,
  signSession,
} from "@/lib/auth";

export async function POST(request: Request) {
  if (!authConfigured()) {
    return NextResponse.json(
      { error: "Admin login not configured. Set ADMIN_PASSWORD in .env.local." },
      { status: 503 }
    );
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body.password !== "string") {
    return NextResponse.json({ error: "Password is required" }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";
  const configuredEmail = process.env.ADMIN_EMAIL;
  if (configuredEmail && email.toLowerCase() !== configuredEmail.toLowerCase()) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  if (!checkAdminPassword(body.password)) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isHttps = forwardedProto === "https" || new URL(request.url).protocol === "https:";

  const response = NextResponse.json({ ok: true, email: adminEmail() });
  response.cookies.set(SESSION_COOKIE, signSession("admin"), {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
}
