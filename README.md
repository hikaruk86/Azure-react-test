# プロジェクト名

Next.js 実装課題

## 概要

このプロジェクトは、Next.js 実装課題です。
フロントエンドエンジニアとしてさらなるスキルアップを目指し、React のフレームワークである Next.js を学びます。このプログラムでは、サーバーサイドレンダリング（SSR）など、Next.js の強力な機能を活用した実装力を身につけることを目指します。また、TypeScript についても学習し、型安全なコードを書く技術を習得します。

## インストール

以下のコマンドを実行して、プロジェクトをインストール/起動します。

```bash
git clone git@github.com:ALCHEMY-curriculum/Curriculum_React-Next.js.git
pnpm install
pnpm run dev

※pnpm installがうまくいかない場合下記コマンドを打ってください
npm list -g --depth=0 | grep pnpm

pnpm@9.9.0のように表示されない場合は npm install -g pnpm@latest-10 でpnpmをインストールしてください。


```

## 環境構築

1. .env ファイルを作成し下記をコピペ

```
   NEXT_PUBLIC_API_URL=http://localhost:3000/api # 本番や開発用のAPI URL
   NEXT_PUBLIC_ENABLE_API_MOCKING=true # APIモックの設定（true: 有効, false: 無効）
   NEXT_PUBLIC_APP_URL=http://localhost:3000 # フロントエンドのURL
```
