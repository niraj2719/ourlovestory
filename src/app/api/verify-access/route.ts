import crypto from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import type { CoupleRole } from "@/types/scrapbook";

const COOKIE_NAME = "osm_access";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 7; // 7 days

function getSecret(): string {
  return (
    process.env.ACCESS_SESSION_SECRET ||
    "ourspecialmemory-niraj-dikshika-2021-secret"
  );
}

function normalizePhone(input: string): string {
  const digits = input.replace(/\D/g, "");
  return digits.length >= 10 ? digits.slice(-10) : digits;
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signToken(role: CoupleRole): string {
  const payload = `${role}.${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getSecret())
    .update(payload)
    .digest("hex");
  return `${payload}.${sig}`;
}

function verifyToken(token: string | undefined): CoupleRole | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [role, ts, sig] = parts;
  if (role !== "you" && role !== "her") return null;

  const expectedSig = crypto
    .createHmac("sha256", getSecret())
    .update(`${role}.${ts}`)
    .digest("hex");

  if (!safeEqual(sig, expectedSig)) return null;
  return role;
}

export async function GET() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  const role = verifyToken(token);

  if (!role) {
    return NextResponse.json({ verified: false }, { status: 200 });
  }
  return NextResponse.json({ verified: true, role }, { status: 200 });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { phone?: string };
    const normalized = normalizePhone(String(body?.phone ?? ""));

    if (normalized.length !== 10) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const nirajPhone = normalizePhone(
      process.env.ACCESS_PHONE_NIRAJ || "8112824909"
    );
    const dikshikaPhone = normalizePhone(
      process.env.ACCESS_PHONE_DIKSHIKA || "7007508689"
    );

    let role: CoupleRole | null = null;
    if (safeEqual(normalized, nirajPhone)) {
      role = "you";
    } else if (safeEqual(normalized, dikshikaPhone)) {
      role = "her";
    }

    if (!role) {
      return NextResponse.json(
        {
          ok: false,
          error: "Access denied. This private space is only for Niraj & Dikshika.",
        },
        { status: 401 }
      );
    }

    const token = signToken(role);
    const response = NextResponse.json({ ok: true, role }, { status: 200 });
    response.cookies.set({
      name: COOKIE_NAME,
      value: token,
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: COOKIE_MAX_AGE,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true }, { status: 200 });
  response.cookies.set({
    name: COOKIE_NAME,
    value: "",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
  return response;
}
