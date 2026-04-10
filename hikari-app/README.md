# ヒカリ電機 アフターサービスポータル

ヒカリ電機のアフターサービスポータル。レガシーPHP（2005年構築）をNext.js + TypeScript + Tailwind CSSへ移行したWebアプリです。

## 技術スタック

- **フレームワーク**: [Next.js 16](https://nextjs.org/) (App Router)
- **言語**: TypeScript（strict モード）
- **スタイリング**: Tailwind CSS v4 + Noto Sans JP
- **バリデーション**: Zod
- **テスト**: Vitest + @testing-library/react

## ディレクトリ構成

```
src/
├── app/
│   ├── page.tsx              # ホームページ
│   ├── faq/page.tsx          # よくあるご質問（アコーディオン）
│   ├── contact/page.tsx      # お問い合わせフォーム
│   ├── parts/page.tsx        # 部品カタログ検索
│   ├── warranty/page.tsx     # 保証情報検索
│   └── api/
│       ├── contact/route.ts  # お問い合わせAPIルート（CSRF検証付き）
│       ├── warranty/route.ts # 保証情報APIルート
│       └── csrf/route.ts     # CSRFトークン発行エンドポイント
├── components/
│   ├── Header.tsx            # ナビゲーション（ダークモード、モバイルメニュー）
│   └── Footer.tsx
└── lib/
    ├── schemas.ts            # Zodバリデーションスキーマ
    └── csrf.ts               # CSRF対策ユーティリティ
```

## 開発環境の起動

```bash
# hikari-app/ ディレクトリで実行
cd hikari-app

# 依存関係のインストール
npm install

# 開発サーバー起動（http://localhost:3000）
npm run dev

# プロダクションビルド
npm run build

# ユニット・統合テスト（Vitest）
npm run test

# リント
npm run lint
```

## 主な機能

| ページ | URL | 説明 |
|--------|-----|------|
| ホーム | `/` | ニュース、サービス案内 |
| FAQ | `/faq` | よくあるご質問（アコーディオン検索） |
| お問い合わせ | `/contact` | フォーム送信（Zodバリデーション + CSRF対策） |
| 部品カタログ | `/parts` | 部品検索 |
| 保証情報 | `/warranty` | シリアル番号による保証確認 |

## デザイン

- **カラー**: 白・赤（#E00020）・グレー（ヒカリブランド準拠）
- **フォント**: Noto Sans JP
- **レスポンシブ**: モバイルファースト（ハンバーガーメニュー）
- **ダークモード**: OS設定と連動、手動切替も可能
- **アクセシビリティ**: セマンティックHTML、ARIA属性、ラベル関連付け
