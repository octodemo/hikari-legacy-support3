import crypto from "crypto";

export const CSRF_COOKIE = "csrf_token";
export const CSRF_HEADER = "x-csrf-token";

/** 32バイトのランダムなCSRFトークンを生成する */
export function generateCsrfToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * リクエストのCSRFトークンを検証する（ダブルサブミットクッキー方式）
 * クッキーのトークンとヘッダーのトークンが一致するか確認する
 */
export function validateCsrfToken(
  headerToken: string | null,
  cookieToken: string | null
): boolean {
  if (!headerToken || !cookieToken) return false;
  if (headerToken.length !== cookieToken.length) return false;
  // タイミング攻撃を防ぐため定数時間比較を使用
  return crypto.timingSafeEqual(
    Buffer.from(headerToken),
    Buffer.from(cookieToken)
  );
}
