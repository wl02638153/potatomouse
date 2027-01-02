# Potato Mouse Brand Website

Potato Mouse 鼠泥寶寶官方品牌形象網站（Vue 3 + Vite + TypeScript + Vue Router，純 CSS）。

## 開發

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # vue-tsc + vite build，輸出至 dist/
npm run preview
```

## Routes

`/` 首頁・`/about` 品牌故事・`/characters` 角色世界・`/products`、`/products/:slug` 原創商品・其他：404

## 內容與素材來源（交付說明）

- JAC-38／JAC-40：未經品牌方核實的角色設定與圖、合作案例、社群／展覽／聯名／授權宣稱、暫名商品、外連皆已移除，原資料見 commit 129030b；未核實資訊不視為官方事實。
- 品牌經歷僅使用品牌方提供的 5 張歷年活動原圖（`public/images/timeline`，轉 webp）；年份依檔名呈現。
- 資料集中於 `src/data/brand.ts`、`src/data/site.ts`、`src/data/products.ts`。

## 仍需品牌方補充

高解析角色原稿與官方角色設定／命名、正式商品照與商品資料、購買與社群連結、合作方標誌使用許可、商業合作聯絡方式、正式 OG 分享圖、正式品牌字體與色碼。

## 備註

本分支僅為本機成果，尚未 push／部署。若 `node_modules` 是在 Windows 安裝，Linux 上需重新 `npm ci`。
