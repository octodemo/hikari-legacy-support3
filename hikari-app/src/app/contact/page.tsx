"use client";

import { useState, useEffect, useRef, type FormEvent } from "react";
import { Mail, Phone, User, Package, MessageSquare, Send, CheckCircle, AlertCircle, Loader2 } from "lucide-react";
import { contactSubjects, subjectLabels, type ContactFormData } from "@/lib/schemas";
import { CSRF_HEADER } from "@/lib/csrf";

type FormErrors = Partial<Record<keyof ContactFormData | "_form", string[]>>;

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    product_ref: "",
    subject: "repair",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [csrfReady, setCsrfReady] = useState(false);
  const csrfToken = useRef<string | null>(null);

  // マウント時にCSRFトークンを取得
  useEffect(() => {
    fetch("/api/csrf")
      .then((r) => r.json())
      .then((d: { token: string }) => {
        csrfToken.current = d.token;
        setCsrfReady(true);
      })
      .catch(() => {
        setErrors({ _form: ["セキュリティトークンの取得に失敗しました。ページを再読み込みしてください。"] });
      });
  }, []);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // 入力時にそのフィールドのエラーをクリア
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FormErrors];
        return next;
      });
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    setSuccess(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(csrfToken.current ? { [CSRF_HEADER]: csrfToken.current } : {}),
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrors(data.errors ?? { _form: ["送信に失敗しました。"] });
        return;
      }

      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        phone: "",
        product_ref: "",
        subject: "repair",
        message: "",
      });
    } catch {
      setErrors({ _form: ["ネットワークエラーが発生しました。時間を置いて再度お試しください。"] });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="bg-hikari-off-white dark:bg-hikari-dark-bg min-h-screen py-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* ページヘッダー */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-hikari-black dark:text-hikari-dark-text mb-3">
            お問い合わせ
          </h1>
          <div className="w-16 h-[3px] bg-hikari-red mx-auto mb-4" />
          <p className="text-hikari-dark-gray dark:text-hikari-medium-gray">
            修理・部品・保証に関するご質問やご意見をお寄せください。
          </p>
        </div>

        {/* 成功メッセージ */}
        {success && (
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-hikari-success/30 bg-hikari-success/5 p-4">
            <CheckCircle className="size-5 text-hikari-success shrink-0 mt-0.5" />
            <p className="text-hikari-success text-sm leading-relaxed">
              お問い合わせを受け付けました。担当者より折り返しご連絡いたします。
            </p>
          </div>
        )}

        {/* グローバルエラー */}
        {errors._form && (
          <div className="mb-8 flex items-start gap-3 rounded-lg border border-hikari-error/30 bg-hikari-error/5 p-4">
            <AlertCircle className="size-5 text-hikari-error shrink-0 mt-0.5" />
            <p className="text-hikari-error text-sm leading-relaxed">{errors._form[0]}</p>
          </div>
        )}

        {/* フォームカード */}
        <div className="bg-white dark:bg-hikari-dark-surface rounded-lg shadow-md border-t-[3px] border-t-hikari-red">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
            {/* 名前・メール 2カラム */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FieldWrapper id="contact-name" label="お名前" required error={errors.name}>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-hikari-medium-gray" />
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="山田 太郎"
                    className={inputClass(!!errors.name)}
                  />
                </div>
              </FieldWrapper>

              <FieldWrapper id="contact-email" label="メールアドレス" required error={errors.email}>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-hikari-medium-gray" />
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="taro@example.com"
                    className={inputClass(!!errors.email)}
                  />
                </div>
              </FieldWrapper>
            </div>

            {/* 電話番号・製品型番 2カラム */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <FieldWrapper id="contact-phone" label="電話番号" error={errors.phone}>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-hikari-medium-gray" />
                  <input
                    id="contact-phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="03-1234-5678"
                    className={inputClass(!!errors.phone)}
                  />
                </div>
              </FieldWrapper>

              <FieldWrapper id="contact-product-ref" label="製品型番" error={errors.product_ref}>
                <div className="relative">
                  <Package className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-hikari-medium-gray" />
                  <input
                    id="contact-product-ref"
                    type="text"
                    name="product_ref"
                    value={formData.product_ref}
                    onChange={handleChange}
                    placeholder="HK-2024-A1"
                    className={inputClass(!!errors.product_ref)}
                  />
                </div>
              </FieldWrapper>
            </div>

            {/* 件名 */}
            <FieldWrapper id="contact-subject" label="お問い合わせ内容" required error={errors.subject}>
              <select
                id="contact-subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={inputClass(!!errors.subject, "appearance-none cursor-pointer")}
              >
                {contactSubjects.map((key) => (
                  <option key={key} value={key}>
                    {subjectLabels[key]}
                  </option>
                ))}
              </select>
            </FieldWrapper>

            {/* メッセージ */}
            <FieldWrapper id="contact-message" label="メッセージ" required error={errors.message}>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 size-4 text-hikari-medium-gray" />
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="お問い合わせ内容を詳しくご記入ください"
                  className={inputClass(!!errors.message, "pl-10 resize-none")}
                />
              </div>
            </FieldWrapper>

            {/* 送信ボタン */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting || !csrfReady}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-hikari-red hover:bg-hikari-red-dark text-white font-medium px-8 py-3 rounded transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <Loader2 className="size-4 animate-spin" />
                ) : (
                  <Send className="size-4" />
                )}
                {isSubmitting ? "送信中..." : "送信する"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------- */
/* ヘルパーコンポーネント・ユーティリティ                 */
/* -------------------------------------------------- */

function FieldWrapper({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string[];
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-hikari-black dark:text-hikari-dark-text mb-1.5"
      >
        {label}
        {required && <span className="text-hikari-red ml-1">*</span>}
      </label>
      {children}
      {error && (
        <p className="mt-1 text-xs text-hikari-error">{error[0]}</p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean, extra = "") {
  return [
    "w-full rounded border bg-white dark:bg-hikari-dark-bg text-hikari-black dark:text-hikari-dark-text pl-10 pr-3 py-2.5 text-sm",
    "outline-none transition-colors duration-200",
    "placeholder:text-hikari-medium-gray",
    hasError
      ? "border-hikari-error focus:border-hikari-error"
      : "border-hikari-light-gray dark:border-hikari-dark-border focus:border-hikari-red",
    extra,
  ].join(" ");
}
