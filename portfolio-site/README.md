# ri1209x Portfolio Site

Vite + React + Tailwind CSS + Cloudflare Pages (Functions + D1) を使用したポートフォリオサイト

## 機能

- GitHub リポジトリ一覧表示
- 訪問者カウンター（D1データベース使用）
- お問い合わせフォーム（D1データベースに保存）

## 技術スタック

- **フロントエンド**: Vite, React, TypeScript, Tailwind CSS
- **バックエンド**: Cloudflare Pages Functions
- **データベース**: Cloudflare D1
- **デプロイ**: Cloudflare Pages + GitHub Actions

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. D1 データベースの作成

```bash
# D1データベースを作成
wrangler d1 create portfolio-db

# マイグレーションを適用
wrangler d1 migrations apply portfolio-db --local
wrangler d1 migrations apply portfolio-db --remote
```

### 3. ローカル開発

```bash
# フロントエンド開発サーバー
npm run dev

# Cloudflare Pages Functions (別ターミナル)
npx wrangler pages dev dist --d1 DB=portfolio-db
```

### 4. ビルド

```bash
npm run build
```

## デプロイ

### 手動デプロイ

```bash
# wranglerにログイン
npx wrangler login

# ビルド
npm run build

# デプロイ
npm run deploy
```

### 自動デプロイ（GitHub Actions）

1. GitHubリポジトリに以下の Secrets を設定:
   - `CLOUDFLARE_API_TOKEN`: Cloudflare API Token
   - `CLOUDFLARE_ACCOUNT_ID`: Cloudflare Account ID

2. `main` ブランチにプッシュすると自動デプロイ

## API エンドポイント

| エンドポイント | メソッド | 説明 |
|-------------|---------|------|
| `/api/visits` | GET | 訪問者数を取得・記録 |
| `/api/contact` | POST | お問い合わせフォーム送信 |

### API 使用例

```bash
# 訪問者数取得
curl https://your-site.pages.dev/api/visits

# お問い合わせ送信
curl -X POST https://your-site.pages.dev/api/contact \
  -H "Content-Type: application/json" \
  -d '{"name":"太郎","email":"taro@example.com","message":"こんにちは"}'
```

## プロジェクト構成

```
portfolio-site/
├── functions/          # Cloudflare Pages Functions
│   └── api/
│       ├── visits.ts   # 訪問者カウンターAPI
│       └── contact.ts  # お問い合わせAPI
├── public/             # 静的ファイル
├── sql/                # データベーススキーマ
│   └── schema.sql
├── src/                # Reactソースコード
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .github/            # GitHub Actions
│   └── workflows/
│       └── deploy.yml
├── wrangler.toml       # Cloudflare設定
├── tailwind.config.js  # Tailwind CSS設定
├── postcss.config.js   # PostCSS設定
└── package.json
```

## Cloudflare D1 操作コマンド

```bash
# ローカルDB確認
wrangler d1 execute portfolio-db --local --command "SELECT * FROM access_logs"

# リモートDB確認
wrangler d1 execute portfolio-db --remote --command "SELECT * FROM contacts"

# マイグレーション作成
wrangler d1 migrations create portfolio-db "add_new_table"
```

## ライセンス

MIT