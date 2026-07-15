"use server";

import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { redirect } from "next/navigation";

const SECRET_KEY = new TextEncoder().encode(
  process.env.ADMIN_JWT_SECRET || "fallback_minimum_32_character_secret_key_here"
);
const SESSION_COOKIE_NAME = "admin_session";

interface SessionPayload {
  username: string;
  role: string;
  exp: number;
}

/**
 * Validates entered credentials against secure server configuration constants
 */
export async function authenticateAdminCredentials(username: string, password: string): Promise<boolean> {
  const secureUsername = process.env.ADMIN_USERNAME || "Qr-Res";
  const securePassword = process.env.ADMIN_PASSWORD || "orders123";
  
  return username === secureUsername && password === securePassword;
}

/**
 * Signs and provisions a fresh admin workspace session token cookie
 */
export async function createAdminSession(username: string) {
  const expirationTime = Math.floor(Date.now() / 1000) + 60 * 60 * 8; // 8-hour shift duration
  
  const token = await new SignJWT({ username, role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime(expirationTime)
    .sign(SECRET_KEY);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    expires: new Date(expirationTime * 1000),
    path: "/",
  });
}

/**
 * Validates incoming browser session tokens
 */
export async function verifyAdminSession(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  
  if (!token) return false;

  try {
    const { payload } = await jwtVerify(token, SECRET_KEY, {
      algorithms: ["HS256"],
    });
    return !!payload;
  } catch (err) {
    return false;
  }
}

/**
 * Destroys current authentication state elements during logout loops
 */
export async function clearAdminSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
}

export async function logoutAdmin() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  redirect("/login");
}