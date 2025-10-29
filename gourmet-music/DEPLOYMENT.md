# Gourmet Music デプロイガイド

## 方法1: Vercel（推奨）

### オプションA: Vercel CLI（コマンドライン）

1. **Vercel CLIのインストール**
```bash
npm install -g vercel
```

2. **ログイン**
```bash
vercel login
```

3. **デプロイ**
```bash
cd /home/user/test/gourmet-music
vercel
```

初回デプロイ時に質問されます：
- Set up and deploy? → **Yes**
- Which scope? → あなたのアカウント選択
- Link to existing project? → **No**
- What's your project's name? → **gourmet-music**（またはお好きな名前）
- In which directory is your code located? → **./（Enter）**

4. **本番環境へのデプロイ**
```bash
vercel --prod
```

### オプションB: Vercel Dashboard（Web UI）

1. https://vercel.com にアクセス
2. GitHubアカウントでサインイン
3. 「New Project」をクリック
4. GitHubリポジトリを接続
5. プロジェクト設定:
   - Framework Preset: **Next.js**
   - Root Directory: **gourmet-music**（もしくは`./`）
   - Build Command: `npm run build`
   - Output Directory: `.next`
6. 「Deploy」をクリック

デプロイが完了すると、URLが発行されます（例: `https://gourmet-music.vercel.app`）

---

## 方法2: Netlify

1. https://netlify.com にアクセス
2. 「Add new site」→「Import an existing project」
3. GitHubリポジトリを接続
4. ビルド設定:
   - Base directory: `gourmet-music`
   - Build command: `npm run build`
   - Publish directory: `.next`
5. 「Deploy site」をクリック

---

## 方法3: Docker

### Dockerfileの作成

```dockerfile
FROM node:18-alpine AS base

# Install dependencies
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm ci

# Build
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

### ビルドと実行

```bash
# イメージのビルド
docker build -t gourmet-music .

# コンテナの実行
docker run -p 3000:3000 gourmet-music
```

---

## 環境変数

本番環境で必要な環境変数（将来的に追加する場合）：

- `DATABASE_URL`: データベース接続URL
- `NEXT_PUBLIC_API_URL`: API URL
- その他の環境変数

Vercelの場合：
1. Dashboard → プロジェクト選択 → Settings → Environment Variables
2. 変数を追加

---

## デプロイ後の確認事項

✅ すべてのページが正しく表示される
✅ 音楽プレーヤーが動作する
✅ ランキングページが表示される
✅ 店舗ページが表示される
✅ アニメーションが正しく動作する
✅ レスポンシブデザインが機能する

---

## カスタムドメインの設定

### Vercel
1. Dashboard → プロジェクト → Settings → Domains
2. カスタムドメインを追加
3. DNS設定を更新

### Netlify
1. Site settings → Domain management
2. カスタムドメインを追加
3. DNS設定を更新

---

## トラブルシューティング

### ビルドエラー
```bash
# ローカルでビルドを確認
npm run build
```

### 依存関係の問題
```bash
# node_modulesとlockファイルを削除して再インストール
rm -rf node_modules package-lock.json
npm install
npm run build
```

### 環境変数の問題
- Vercel Dashboardで環境変数が正しく設定されているか確認
- デプロイ後に環境変数を追加した場合は、再デプロイが必要

---

## パフォーマンス最適化

デプロイ後に実施すべき最適化：

1. **画像の最適化**: Next.js Image コンポーネントの使用
2. **コード分割**: 動的インポートの活用
3. **キャッシング**: Vercelの自動キャッシングを活用
4. **CDN**: Vercelは自動的にCDNを使用

---

## 更新とメンテナンス

### コードの更新をデプロイ

```bash
# 変更をコミット
git add .
git commit -m "Update: 機能の説明"
git push

# Vercel CLIを使用する場合
vercel --prod
```

GitHubと連携している場合、pushすると自動的にデプロイされます。
