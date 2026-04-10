import { NextResponse } from "next/server";
import { generateCsrfToken, CSRF_COOKIE } from "@/lib/csrf";

/** CSRFトークンを生成してクッキーにセットし、レスポンスボディにも返す */
export async function GET() {
  const token = generateCsrfToken();
  const response = NextResponse.json({ token });
  response.cookies.set(CSRF_COOKIE, token, {
    httpOnly: true, // XSS対策: JavaScriptからアクセス不可（クライアントはレスポンスボディのtokenを使用）
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  return response;
}
