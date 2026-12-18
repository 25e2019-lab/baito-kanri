# アルバイト管理アプリ

## ローカルで起動
1. Node.js LTSをインストールします。
2. このフォルダでターミナルを開きます。
3. `npm install`
4. `npm run dev`

## Cloudflare Workersに公開
1. `npm install` を実行します。
2. `npx wrangler login` を実行し、ブラウザでCloudflareにログインします。
3. `npm run deploy` を実行します。
4. 初回デプロイ後、Cloudflareが表示する `https://baito-kanri.<アカウントのサブドメイン>.workers.dev` を開きます。

アプリのデータはブラウザのlocalStorageに保存されます。
