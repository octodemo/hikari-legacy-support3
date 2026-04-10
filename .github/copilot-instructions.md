# Hikari SAV — レガシー PHP ポータル移行プロジェクト

## 言語

すべての会話は**日本語**で行うこと。コード内のコメントも日本語を優先する。

## 概要

ヒカリ電機（Hikari Electric）のアフターサービスポータル。2005年に構築されたレガシー PHP コードベースを、モダンなスタックへ移行する。

## 移行先スタック

- **フレームワーク**: Next.js (App Router)
- **言語**: TypeScript（strict モード）
- **スタイリング**: Tailwind CSS
- **テスト**: Vitest（ユニット／統合）+ Playwright（E2E）

## レガシー構成（参考）

```
config.php       → DB接続、訪問者カウンター、ユーティリティ関数
index.php        → ホームページ（ニュース、リンク）
contact.php      → お問い合わせフォーム（POST → DB保存 + mail()）
faq.php          → FAQ検索（PHPハードコード配列、DB未使用）
pieces.php       → 部品カタログ検索（DBクエリ）
garantie.php     → 保証情報検索（シリアル番号でDBクエリ）
database.sql     → スキーマ: contact_messages, spare_parts, product_registrations
```

## デザイン方針

- **モダン**: クリーンで洗練されたUI、テーブルレイアウト廃止
- **レスポンシブ**: モバイルファーストで全画面サイズに対応
- **ダークモード**: ライト／ダーク切り替えに対応（`dark:` ユーティリティ使用）
- **アクセシビリティ**: セマンティック HTML、適切な ARIA 属性

## セキュリティ

- **バリデーション必須**: サーバーサイドで Zod 等によるスキーマバリデーションを行う
- **SQLインジェクション対策**: パラメータ化クエリまたは ORM（Prisma 等）を使用し、ユーザー入力を直接クエリに埋め込まない
- **XSS対策**: React のデフォルトエスケープを活用し、`dangerouslySetInnerHTML` は使用しない
- **CSRF対策**: フォーム送信には適切なトークンを使用する
- **環境変数**: 認証情報はすべて `.env` で管理し、コードにハードコードしない

## テスト

- **Vitest**: コンポーネント、ユーティリティ関数、API ルートのユニットテスト・統合テスト
- テストファイルは `__tests__/` または `.test.ts` / `.spec.ts` で配置

## データベース

MySQL → PostgreSQL 等への移行を検討。既存の3テーブル:

| テーブル | 用途 |
|---------|------|
| `contact_messages` | お問い合わせフォーム送信内容 |
| `spare_parts` | 部品カタログ（品番、名称、カテゴリ、価格、在庫） |
| `product_registrations` | 保証記録（シリアル番号、購入日、保証期限、顧客情報） |

## ビルド・実行

```bash
npm install          # 依存関係のインストール
npm run dev          # 開発サーバー起動
npm run build        # プロダクションビルド
npm run test         # Vitest 実行（ユニット・統合テスト）
```
