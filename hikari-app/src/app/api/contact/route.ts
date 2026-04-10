import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/schemas";
import { CSRF_COOKIE, CSRF_HEADER, validateCsrfToken } from "@/lib/csrf";

export async function POST(request: NextRequest) {
  // CSRFトークン検証（ダブルサブミットクッキー方式）
  const headerToken = request.headers.get(CSRF_HEADER);
  const cookieToken = request.cookies.get(CSRF_COOKIE)?.value ?? null;
  if (!validateCsrfToken(headerToken, cookieToken)) {
    return NextResponse.json(
      { success: false, errors: { _form: ["不正なリクエストです。ページを再読み込みして再度お試しください。"] } },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      const errors = result.error.flatten().fieldErrors;
      return NextResponse.json(
        { success: false, errors },
        { status: 400 }
      );
    }

    // バリデーション済みデータをログ出力（DB保存の代替）
    console.log("お問い合わせ受信:", result.data);

    return NextResponse.json(
      { success: true, message: "お問い合わせを受け付けました。" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { success: false, errors: { _form: ["リクエストの処理に失敗しました。"] } },
      { status: 500 }
    );
  }
}
