# Gourmet Music 🎵🍽️

Apple Music風のインターフェースで店舗の楽曲を楽しむ、新感覚グルメサイト

## 特徴

### デザイン
- **カラーテーマ**: 黒背景 × 金 × ピンクグラデーション
- **Apple Music風UI**: モダンで洗練されたインターフェース
- **波形アニメーション**: 再生中の楽曲を視覚的に表現
- **レスポンシブデザイン**: モバイル・タブレット・デスクトップ対応

### 主な機能

#### 1. 音楽プレーヤー
- 楽曲の再生・一時停止
- 自動再生機能（ON/OFF可能）
- 音量調整
- プレイリスト管理
- 波形ビジュアライゼーション

#### 2. ランキングシステム
- 再生数に基づく自動ランキング
- リアルタイム更新
- トップ3の特別表示
- 順位変動の表示

#### 3. 店舗情報
- 店舗詳細ページ
- メニュー表示
- 写真ギャラリー
- 動画コンテンツ
- アクセス情報（住所、電話、営業時間）

#### 4. 歌詞表示
- 楽曲ごとの歌詞表示
- 見やすいレイアウト

#### 5. アップロード機能
- 楽曲のアップロード
- 店舗情報の登録
- メニューの追加
- 写真・動画のアップロード

## 技術スタック

- **フレームワーク**: Next.js 16 (App Router)
- **言語**: TypeScript
- **スタイリング**: Tailwind CSS
- **アニメーション**: Framer Motion
- **アイコン**: React Icons
- **音楽再生**: HTML5 Audio API

## セットアップ

### 必要な環境
- Node.js 18以上
- npm または yarn

### インストールと起動

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

## プロジェクト構造

```
gourmet-music/
├── app/                      # Next.js App Router
│   ├── page.tsx             # ホームページ
│   ├── ranking/             # ランキングページ
│   ├── restaurants/         # 店舗一覧・詳細
│   ├── songs/               # 楽曲詳細
│   ├── admin/               # 管理画面
│   └── api/                 # APIルート
├── components/              # Reactコンポーネント
│   ├── Navbar.tsx          # ナビゲーションバー
│   ├── SongCard.tsx        # 楽曲カード
│   └── MusicPlayer.tsx     # 音楽プレーヤー
├── context/                 # React Context
│   └── MusicPlayerContext.tsx
├── lib/                     # ユーティリティ
│   └── data.ts             # モックデータ
├── types/                   # TypeScript型定義
│   └── index.ts
└── public/                  # 静的ファイル
    └── uploads/            # アップロードファイル
```

## 使い方

### ホームページ
- 人気の楽曲と新着楽曲を表示
- 楽曲カードをクリックして再生
- ランキングへのリンク

### ランキングページ
- 再生数順にランキング表示
- トップ3は大きく表示
- 各楽曲の再生ボタン

### 店舗ページ
- 店舗一覧から店舗を選択
- 店舗詳細で楽曲、メニュー、写真を確認
- アクセス情報の確認

### 楽曲詳細
- 楽曲の詳細情報
- 歌詞の表示
- 関連楽曲の表示

### 管理画面
- 楽曲のアップロード
- 店舗情報の登録
- メニューの追加
- 写真・動画のアップロード

## カスタマイズ

### カラーテーマの変更
`app/globals.css` の `:root` セクションでカラー変数を編集できます。

```css
:root {
  --background: #000000;
  --gold: #FFD700;
  --pink-start: #FF1B6B;
  --pink-end: #FF6B9D;
}
```

### モックデータの編集
`lib/data.ts` でモックデータを編集できます。

## 今後の拡張

- データベース統合（Prisma + PostgreSQL/SQLite）
- 実際のファイルアップロード機能
- ユーザー認証
- お気に入り機能
- コメント・レビュー機能
- 検索機能
- ソーシャルシェア
- プレイリスト作成

## デプロイ

Vercelでのデプロイが最も簡単です：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

詳細は [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) をご覧ください。
