import { NextResponse } from "next/server";
import { subscribe } from "@/lib/newsletter";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { email?: unknown } | null;
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email" }, { status: 400 });
  }
  const { already } = await subscribe(email);
  return NextResponse.json(
    { message: already ? "already-subscribed" : "subscribed" },
    { status: already ? 200 : 201 }
  );
}
