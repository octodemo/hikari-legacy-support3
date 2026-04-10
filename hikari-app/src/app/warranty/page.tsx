"use client";

import { useState } from "react";

type WarrantyResult = {
  found: true;
  registration: {
    serialNumber: string;
    productName: string;
    productModel: string;
    purchaseDate: string;
    warrantyEnd: string;
    customerName: string;
  };
} | {
  found: false;
};

export default function WarrantyPage() {
  const [serial, setSerial] = useState("");
  const [result, setResult] = useState<WarrantyResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setResult(null);

    const trimmed = serial.trim();
    if (!trimmed) {
      setError("シリアル番号を入力してください");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/warranty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ serialNumber: trimmed }),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.errors?.[0] ?? "リクエストに失敗しました");
        return;
      }

      setResult(data);
    } catch {
      setError("通信エラーが発生しました。もう一度お試しください。");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-hikari-dark-bg">
      {/* ヘッダーセクション */}
      <section className="bg-hikari-off-white dark:bg-hikari-dark-surface border-b border-hikari-light-gray dark:border-hikari-dark-border">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-hikari-black dark:text-hikari-dark-text">
            保証・修理情報
          </h1>
          <p className="mt-2 text-hikari-medium-gray dark:text-hikari-dark-text/70">
            製品保証の確認とシリアル番号による保証状況の検索
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        {/* セクション1: 保証規定 */}
        <section>
          <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-1">
            保証規定
          </h2>
          <div className="mb-4 h-0.5 w-12 bg-hikari-red" />
          <div className="overflow-x-auto rounded-lg border border-hikari-light-gray dark:border-hikari-dark-border">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hikari-light-gray bg-hikari-off-white dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
                  <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                    製品カテゴリ
                  </th>
                  <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                    保証期間
                  </th>
                  <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                    備考
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { icon: "📺", name: "液晶テレビ CRYSTA", period: "2年間", note: "部品代・技術料込み。液晶パネルは3年保証" },
                  { icon: "🌬️", name: "空気清浄機", period: "2年間", note: "部品代・技術料込み。フィルターは6ヶ月保証" },
                  { icon: "🍳", name: "電子レンジ", period: "2年間", note: "部品代・技術料込み。マグネトロンは5年保証" },
                  { icon: "🖨️", name: "コピー機", period: "1年間", note: "部品代のみ。保守契約をお勧めします" },
                ].map((row, idx) => (
                  <tr
                    key={row.name}
                    className={`border-b border-hikari-light-gray transition-colors hover:bg-hikari-off-white dark:border-hikari-dark-border dark:hover:bg-hikari-dark-surface/80 ${
                      idx % 2 === 1
                        ? "bg-hikari-off-white/50 dark:bg-hikari-dark-surface/30"
                        : "bg-white dark:bg-hikari-dark-bg"
                    }`}
                  >
                    <td className="px-4 py-3 text-hikari-black dark:text-hikari-dark-text">
                      {row.icon} {row.name}
                    </td>
                    <td className="px-4 py-3 font-medium text-hikari-black dark:text-hikari-dark-text">
                      {row.period}
                    </td>
                    <td className="px-4 py-3 text-hikari-dark-gray dark:text-hikari-dark-text/80">
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* セクション2: 保証対象外 */}
        <section>
          <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-1">
            保証対象外
          </h2>
          <div className="mb-4 h-0.5 w-12 bg-hikari-red" />
          <div className="rounded-lg border border-hikari-light-gray bg-hikari-off-white p-6 dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
            <ul className="space-y-3 text-hikari-dark-gray dark:text-hikari-dark-text/90">
              {[
                "落下・衝撃による破損",
                "水没・液体による損傷",
                "不正な改造",
                "消耗品（フィルター・ランプ・ローラー等）の自然消耗",
                "業務用途での使用（家庭用製品の場合）",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-0.5 text-hikari-error">●</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* セクション3: シリアル番号検索 */}
        <section>
          <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-1">
            シリアル番号検索
          </h2>
          <div className="mb-4 h-0.5 w-12 bg-hikari-red" />
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:flex-row">
            <input
              type="text"
              value={serial}
              onChange={(e) => setSerial(e.target.value)}
              placeholder="例: SN-2005-XXXXX"
              className="flex-1 rounded-lg border border-hikari-light-gray bg-white px-4 py-3 text-hikari-black placeholder:text-hikari-medium-gray focus:border-hikari-red focus:outline-none focus:ring-2 focus:ring-hikari-red/20 dark:border-hikari-dark-border dark:bg-hikari-dark-surface dark:text-hikari-dark-text dark:placeholder:text-hikari-dark-text/50 dark:focus:border-hikari-red"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-lg bg-hikari-red px-6 py-3 font-medium text-white transition-colors hover:bg-hikari-red-dark disabled:opacity-50 dark:bg-hikari-red dark:hover:bg-hikari-red-dark"
            >
              {loading ? "検索中..." : "検索"}
            </button>
          </form>

          {error && (
            <div className="mt-4 rounded-lg border border-hikari-error/30 bg-hikari-error/5 p-4 text-hikari-error">
              {error}
            </div>
          )}

          {result && result.found && (
            <div className="mt-6 rounded-lg border border-hikari-light-gray bg-white shadow-sm border-t-3 border-t-hikari-red dark:border-hikari-dark-border dark:bg-hikari-dark-surface dark:border-t-hikari-red">
              <div className="p-6">
                <h3 className="text-lg font-semibold text-hikari-black dark:text-hikari-dark-text mb-4">
                  保証情報
                </h3>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {[
                    { label: "製品名", value: result.registration.productName },
                    { label: "型番", value: result.registration.productModel },
                    { label: "購入日", value: result.registration.purchaseDate },
                    { label: "保証期限", value: result.registration.warrantyEnd },
                    { label: "お客様名", value: result.registration.customerName },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <dt className="text-sm text-hikari-medium-gray dark:text-hikari-dark-text/60">
                        {label}
                      </dt>
                      <dd className="mt-1 font-medium text-hikari-black dark:text-hikari-dark-text">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {result && !result.found && (
            <div className="mt-6 rounded-lg border border-hikari-light-gray bg-hikari-off-white p-8 text-center dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
              <p className="text-lg text-hikari-medium-gray dark:text-hikari-dark-text/70">
                該当するシリアル番号が見つかりませんでした
              </p>
              <p className="mt-2 text-sm text-hikari-medium-gray dark:text-hikari-dark-text/50">
                シリアル番号をご確認の上、もう一度お試しください
              </p>
            </div>
          )}
        </section>

        {/* セクション4: 部品供給期間 */}
        <section>
          <h2 className="text-xl font-bold text-hikari-black dark:text-hikari-dark-text mb-1">
            部品供給期間
          </h2>
          <div className="mb-4 h-0.5 w-12 bg-hikari-red" />
          <div className="overflow-x-auto rounded-lg border border-hikari-light-gray dark:border-hikari-dark-border">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-hikari-light-gray bg-hikari-off-white dark:border-hikari-dark-border dark:bg-hikari-dark-surface">
                  <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                    製品カテゴリ
                  </th>
                  <th className="px-4 py-3 font-semibold text-hikari-dark-gray dark:text-hikari-dark-text">
                    部品供給期間
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  { name: "テレビ", period: "製造終了後8年" },
                  { name: "空気清浄機", period: "製造終了後6年" },
                  { name: "電子レンジ", period: "製造終了後8年" },
                  { name: "コピー機", period: "製造終了後5年" },
                ].map((row, idx) => (
                  <tr
                    key={row.name}
                    className={`border-b border-hikari-light-gray transition-colors hover:bg-hikari-off-white dark:border-hikari-dark-border dark:hover:bg-hikari-dark-surface/80 ${
                      idx % 2 === 1
                        ? "bg-hikari-off-white/50 dark:bg-hikari-dark-surface/30"
                        : "bg-white dark:bg-hikari-dark-bg"
                    }`}
                  >
                    <td className="px-4 py-3 text-hikari-black dark:text-hikari-dark-text">
                      {row.name}
                    </td>
                    <td className="px-4 py-3 font-medium text-hikari-black dark:text-hikari-dark-text">
                      {row.period}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
