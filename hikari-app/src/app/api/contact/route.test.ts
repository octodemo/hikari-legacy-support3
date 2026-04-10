import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { POST } from "./route";
import { CSRF_COOKIE, CSRF_HEADER } from "@/lib/csrf";

const TEST_CSRF_TOKEN = "a".repeat(64); // テスト用固定CSRFトークン（32バイトのhex文字列）

function createRequest(data: unknown, includeCsrf = true) {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };
  if (includeCsrf) {
    headers[CSRF_HEADER] = TEST_CSRF_TOKEN;
  }

  const req = new NextRequest("http://localhost/api/contact", {
    method: "POST",
    headers,
    body: JSON.stringify(data),
  });

  // CSRFクッキーを設定
  if (includeCsrf) {
    req.cookies.set(CSRF_COOKIE, TEST_CSRF_TOKEN);
  }

  return req;
}

describe("POST /api/contact", () => {
  it("正常な送信で200を返す", async () => {
    const req = createRequest({
      name: "テスト太郎",
      email: "test@example.com",
      subject: "repair",
      message: "テストメッセージ",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(200);
    expect(body.success).toBe(true);
  });

  it("必須フィールドが空の場合400を返す", async () => {
    const req = createRequest({
      name: "",
      email: "test@example.com",
      subject: "repair",
      message: "",
    });

    const res = await POST(req);
    const body = await res.json();

    expect(res.status).toBe(400);
    expect(body.success).toBe(false);
    expect(Object.keys(body.errors).length).toBeGreaterThan(0);
  });

  it("無効なメールアドレスで400を返す", async () => {
    const req = createRequest({
      name: "テスト",
      email: "invalid-email",
      subject: "repair",
      message: "テスト",
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("無効な件名で400を返す", async () => {
    const req = createRequest({
      name: "テスト",
      email: "test@example.com",
      subject: "invalid_subject",
      message: "テスト",
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
  });

  it("CSRFトークンが無い場合403を返す", async () => {
    const req = createRequest(
      {
        name: "テスト太郎",
        email: "test@example.com",
        subject: "repair",
        message: "テストメッセージ",
      },
      false
    );

    const res = await POST(req);
    expect(res.status).toBe(403);
  });
});
