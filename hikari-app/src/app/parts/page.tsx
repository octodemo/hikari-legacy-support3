"use client";

import { useState } from "react";
import {
  parts,
  categoryLabels,
  categoryIcons,
  stockLabels,
  type StockStatus,
} from "@/data/parts";

const stockIcons: Record<StockStatus, string> = {
  in_stock: "✅",
  on_order: "⏳",
  out_of_stock: "❌",
};

const stockColors: Record<StockStatus, string> = {
  in_stock: "text-hikari-success",
  on_order: "text-hikari-warning",
  out_of_stock: "text-hikari-error",
};

export default function PartsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");

  const hasSearch = query.trim() !== "" || category !== "";

  const filtered = parts.filter((part) => {
    const matchesCategory = category === "" || part.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q === "" ||
      part.reference.toLowerCase().includes(q) ||
      part.name.toLowerCase().includes(q) ||
      part.productModel.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  const formatPrice = (price: number) =>
    `¥${price.toLocaleString("ja-JP")}`;

  return (
    <div className="min-h-screen bg-white dark:bg-hikari-dark-bg">
      {/* ヘッダーセクション */}
      <section className="bg-hikari-off-white dark:bg-hikari-dark-surface border-b border-hikari-light-gray dark:border-hikari-dark-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-hikari-black dark:text-hikari-dark-text">
            部品カタログ
          </h1>
          <p className="mt-2 text-hikari-medium-gray dark:text-hikari-dark-text/70">
            型番・機種名で部品を検索できます
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* 検索フォーム */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="型番・機種名で検索..."
            className="flex-1 rounded-lg border border-hikari-light-gray bg-white px-4 py-3 text-hikari-black placeholder:text-hikari-medium-gray focus:border-hikari-red focus:outline-none focus:ring-2 focus:ring-hikari-red/20 dark:border-hikari-dark-border dark:bg-hikari-dark-surface dark:text-hikari-dark-text dark:placeholder:text-hikari-dark-text/50 dark:focus:border-hikari-red"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-hikari-light-gray bg-white px-4 py-3 text-hikari-black focus:border-hikari-red focus:outline-none focus:ring-2 focus:ring-hikari-red/20 dark:border-hikari-dark-border dark:bg-hikari-dark-surface dark:text-hikari-dark-text dark:focus:border-hikari-red"
          >
            <option value="">すべてのカテゴリ</option>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {categoryIcons[key]} {label}
              </option>
            ))}
          </select>
        </div>

        {/* カテゴリカード（検索前） */}
        {!hasSearch && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(categoryLabels).map(([key, label]) => {
              const count = parts.filter((p) => p.category === key).length;
              return (
                <button
                  key={key}
                  onClick={() => setCategory(key)}
                  className="group rounded-lg border border-hikari-light-gray bg-white shadow-sm border-t-3 border-t-hikari-red transition-shadow hover:shadow-md dark:border-hikari-dark-border dark:bg-hikari-dark-surface dark:border-t-hikari-red"
                >
                  <div className="p-6 text-left">
                    <span className="text-3xl">{categoryIcons[key]}</span>
                    <h3 className="mt-3 text-lg font-semibold text-hikari-black dark:text-hikari-dark-text">
                      {label}
                    </h3>
                    <p className="mt-1 text-sm text-hikari-medium-gray dark:text-hikari-dark-text/70">
                      {count}件の部品
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* 検索結果テーブル */}
        {hasSearch && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-hikari-medium-gray dark:text-hikari-dark-text/70">
                {filtered.length}件の結果
              </p>
              {category && (
                <button
                  onClick={() => setCategory("")}
                  className="text-sm text-hikari-red hover:underline"
                >
                  カテゴリフィルターを解除
                </button>
              )}
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-lg border border-hikari-light-gray bg-hikari-off-white p-12 text-center dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
                <p className="text-lg text-hikari-medium-gray dark:text-hikari-dark-text/70">
                  該当する部品が見つかりませんでした
                </p>
                <p className="mt-2 text-sm text-hikari-medium-gray dark:text-hikari-dark-text/50">
                  検索条件を変更してお試しください
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto rounded-lg border border-hikari-light-gray dark:border-hikari-dark-border">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-hikari-light-gray bg-hikari-off-white dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
                      <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                        型番
                      </th>
                      <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                        品名
                      </th>
                      <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                        対応機種
                      </th>
                      <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                        価格（税別）
                      </th>
                      <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                        在庫状況
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((part, idx) => (
                      <tr
                        key={part.reference}
                        className={`border-b border-hikari-light-gray transition-colors hover:bg-hikari-off-white dark:border-hikari-dark-border dark:hover:bg-hikari-dark-surface/80 ${
                          idx % 2 === 1
                            ? "bg-hikari-off-white/50 dark:bg-hikari-dark-surface/30"
                            : "bg-white dark:bg-hikari-dark-bg"
                        }`}
                      >
                        <td className="whitespace-nowrap px-4 py-3 font-mono text-sm text-hikari-black dark:text-hikari-dark-text">
                          {part.reference}
                        </td>
                        <td className="px-4 py-3 text-hikari-black dark:text-hikari-dark-text">
                          {part.name}
                        </td>
                        <td className="px-4 py-3 text-hikari-dark-gray dark:text-hikari-dark-text/80">
                          {part.productModel}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 font-medium text-hikari-black dark:text-hikari-dark-text">
                          {formatPrice(part.price)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-3">
                          <span className={`font-medium ${stockColors[part.stock]}`}>
                            {stockIcons[part.stock]} {stockLabels[part.stock]}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
