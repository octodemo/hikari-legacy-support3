---
name: frontend-design
description: "ヒカリ電機ブランドのUI設計・実装スキル。Use when: UIコンポーネント作成、ページデザイン、スタイリング、レイアウト構築、フォーム設計、カラー選定、フロントエンド実装。白・赤・グレー配色、Noto Sans JP、Tailwind CSS、Next.js App Router。"
---

# フロントエンドデザインスキル — ヒカリ電機ブランド

日本の大手家電メーカー「ヒカリ電機」のアフターサービスポータルにふさわしい、プロフェッショナルで信頼感のあるUIを構築する。

## When to Use

- 新しいページやセクションのUI設計・実装
- コンポーネント（ボタン、カード、フォーム、テーブル等）の作成
- 既存UIのスタイル修正・ブランド準拠チェック
- レスポンシブレイアウトの構築
- カラーやタイポグラフィの選定判断

## Procedure

1. **カラーパレット確認** — 下記のCSS変数を厳守。赤はアクセントのみ、背景は白ベース
2. **タイポグラフィ適用** — Noto Sans JP、用途別のサイズ・ウェイト表に従う
3. **レイアウト構築** — 最大幅1200px、セクション間60-80px、背景色交互
4. **コンポーネント実装** — ボタン・フォーム・カード・テーブルの仕様に準拠
5. **禁止事項チェック** — 紫系、ネオンカラー、過大な角丸、派手なアニメーション等がないか確認

## ブランドアイデンティティ

### カラーパレット（厳守）

```css
:root {
  --hikari-red: #BE0032;
  --hikari-red-dark: #8C0025;
  --hikari-red-light: #E8003C;
  --hikari-white: #FFFFFF;
  --hikari-off-white: #F7F7F7;
  --hikari-light-gray: #EEEEEE;
  --hikari-black: #333333;
  --hikari-dark-gray: #666666;
  --hikari-medium-gray: #999999;
  --hikari-success: #00875A;
  --hikari-warning: #FF8B00;
  --hikari-error: #DE350B;
  --hikari-info: #0065FF;
  --hikari-dark-bg: #1A1A1A;
  --hikari-dark-surface: #2A2A2A;
  --hikari-dark-text: #E5E5E5;
}
```

### 配色ルール
- **背景は白ベース** — 清潔感・信頼感を最優先
- **赤はアクセントのみ** — CTAボタン、アイコン、見出しのアンダーライン、ナビのアクティブ状態
- **赤を背景色として広範囲に使わない**
- **グレーのグラデーションで奥行き** — #F7F7F7 と #FFFFFF の交互使用

### タイポグラフィ

```css
font-family: 'Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'メイリオ', 'Meiryo', sans-serif;
```

| 用途 | サイズ | ウェイト |
|------|--------|----------|
| ページタイトル | 28-32px | 700 |
| セクション見出し | 20-24px | 600 |
| カード見出し | 16-18px | 500 |
| 本文 | 14-16px | 400 |
| キャプション | 12-13px | 400 |

- `line-height: 1.8` 以上（日本語の可読性）
- `letter-spacing: 0.02em`
- 見出しに赤アンダーライン: `border-bottom: 3px solid var(--hikari-red)`

### レイアウト

**ヘッダー:** 白背景 + 下部に赤ライン(2-3px)、ロゴ左 + ナビ右、モバイルはハンバーガー
**コンテンツ:** 最大幅1200px中央寄せ、セクション間60-80px、カード(角丸8px, shadow)、3→2→1カラム
**フッター:** ダークグレー(#333) + 白テキスト、赤ラインで区切り
**余白:** たっぷり、セクション背景色交互(白→オフホワイト→白)、gap 24px以上

### コンポーネント

**ボタン:** 赤背景+白文字(primary)、白背景+グレーボーダー(secondary)、角丸4px
**フォーム:** 角丸4px、フォーカス時赤ボーダー、ラベルはフィールド上
**テーブル:** ゼブラストライプ、ホバー薄赤、水平線のみ
**カード:** 白背景+影、上部に赤ライン(border-top: 3px solid)、ホバーで影強化

### アイコン・アニメーション
- **Lucide React** — デフォルトグレー、アクティブ時赤
- アニメーションは**控えめ** — transition 0.2s、スクロールでフェードイン
- ローディング: 赤スピナー

## 技術スタック

- **Next.js 14+** (App Router) / **TypeScript** / **Tailwind CSS** / **Noto Sans JP** / **Lucide React**

```typescript
// tailwind.config.ts
const config = {
  theme: {
    extend: {
      colors: {
        hikari: {
          red: '#BE0032', 'red-dark': '#8C0025', 'red-light': '#E8003C',
          black: '#333333', 'dark-gray': '#666666', 'medium-gray': '#999999',
          'light-gray': '#EEEEEE', 'off-white': '#F7F7F7',
        }
      },
      fontFamily: { sans: ['Noto Sans JP', 'Hiragino Kaku Gothic ProN', 'Meiryo', 'sans-serif'] },
    },
  },
}
```

## 禁止事項
- ❌ 紫・青紫グラデーション / ネオンカラー
- ❌ Inter、Roboto、Arial をメインに
- ❌ 角丸16px以上
- ❌ 余白不足 / 派手アニメーション
- ❌ テーブルレイアウト / インラインスタイル

## デザイン方向性
「**白×赤の清潔感**」×「**ミニマルなモダンさ**」— 日本家電メーカーの信頼感と使いやすさを最優先。
