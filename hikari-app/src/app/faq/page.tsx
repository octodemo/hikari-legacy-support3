"use client";

import { useState } from "react";
import { Search, ChevronDown, HelpCircle } from "lucide-react";
import { type FAQ, faqs } from "@/data/faqs";

const categories = ["テレビ", "空気清浄機", "電子レンジ", "コピー機", "一般"] as const;

export default function FAQPage() {
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered: FAQ[] = normalizedQuery
    ? faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(normalizedQuery) ||
          faq.answer.toLowerCase().includes(normalizedQuery) ||
          faq.category.toLowerCase().includes(normalizedQuery),
      )
    : faqs;

  const grouped = categories
    .map((cat) => ({
      category: cat,
      items: filtered.filter((f) => f.category === cat),
    }))
    .filter((g) => g.items.length > 0);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="leading-relaxed tracking-wide">
      {/* ヘッダーセクション */}
      <section className="bg-white dark:bg-hikari-dark-bg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h1 className="text-2xl sm:text-3xl font-bold text-hikari-black dark:text-hikari-dark-text mb-2">
            よくあるご質問
          </h1>
          <p className="text-hikari-dark-gray dark:text-gray-400 mb-8">
            ヒカリ電機製品に関するよくあるご質問と回答をまとめています。
          </p>

          {/* 検索 */}
          <div className="relative max-w-xl">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-hikari-medium-gray dark:text-gray-400 pointer-events-none"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="キーワードで検索…"
              className="w-full pl-10 pr-4 py-3 rounded border border-gray-300 dark:border-hikari-dark-border bg-white dark:bg-hikari-dark-surface text-hikari-black dark:text-hikari-dark-text placeholder:text-hikari-medium-gray dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-hikari-red focus:border-transparent transition-shadow"
            />
          </div>

          {/* 検索結果件数 */}
          <p className="mt-4 text-sm text-hikari-dark-gray dark:text-gray-400">
            検索結果：
            <span className="font-semibold text-hikari-black dark:text-hikari-dark-text">
              {filtered.length}
            </span>{" "}
            件
          </p>
        </div>
      </section>

      {/* FAQ一覧 */}
      <section className="bg-hikari-off-white dark:bg-hikari-dark-surface">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
          {grouped.length === 0 ? (
            <div className="text-center py-16">
              <HelpCircle
                size={48}
                className="mx-auto mb-4 text-hikari-medium-gray dark:text-gray-500"
              />
              <p className="text-lg font-semibold text-hikari-black dark:text-hikari-dark-text mb-2">
                該当するご質問が見つかりませんでした
              </p>
              <p className="text-sm text-hikari-dark-gray dark:text-gray-400">
                別のキーワードで検索するか、お問い合わせフォームよりご連絡ください。
              </p>
            </div>
          ) : (
            <div className="space-y-10">
              {grouped.map((group) => (
                <div key={group.category}>
                  <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-4 pb-3 border-b-[3px] border-hikari-red inline-block">
                    {group.category}
                  </h2>
                  <div className="mt-4 space-y-3">
                    {group.items.map((faq, idx) => {
                      const itemId = `${group.category}-${idx}`;
                      const isOpen = openId === itemId;

                      return (
                        <div
                          key={itemId}
                          className="bg-white dark:bg-hikari-dark-bg border-t-[3px] border-hikari-red rounded-lg shadow-sm overflow-hidden"
                        >
                          <button
                            type="button"
                            onClick={() => toggleItem(itemId)}
                            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-hikari-off-white dark:hover:bg-hikari-dark-surface transition-colors"
                            aria-expanded={isOpen}
                          >
                            <span className="font-semibold text-hikari-black dark:text-hikari-dark-text">
                              Q. {faq.question}
                            </span>
                            <ChevronDown
                              size={18}
                              className={`shrink-0 text-hikari-medium-gray dark:text-gray-400 transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 pt-0">
                              <div className="border-t border-gray-200 dark:border-hikari-dark-border pt-4">
                                <p className="text-sm text-hikari-dark-gray dark:text-gray-300 whitespace-pre-line">
                                  <span className="font-semibold text-hikari-red mr-1">
                                    A.
                                  </span>
                                  {faq.answer}
                                </p>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
