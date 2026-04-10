import { z } from "zod";

/** お問い合わせフォームの件名 */
export const contactSubjects = [
  "repair",
  "parts",
  "warranty",
  "info",
  "complaint",
  "other",
] as const;

/** 件名の日本語ラベルマッピング */
export const subjectLabels: Record<(typeof contactSubjects)[number], string> = {
  repair: "修理のご依頼",
  parts: "部品のご注文",
  warranty: "保証について",
  info: "製品に関するお問い合わせ",
  complaint: "ご意見・クレーム",
  other: "その他",
};

/** お問い合わせフォームのバリデーションスキーマ */
export const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.string().email("有効なメールアドレスを入力してください"),
  phone: z.string().optional(),
  product_ref: z.string().optional(),
  subject: z.enum(contactSubjects, {
    message: "件名を選択してください",
  }),
  message: z.string().min(1, "メッセージを入力してください"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
