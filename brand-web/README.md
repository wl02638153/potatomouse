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

`/` 首頁・`/about` 品牌故事・`/characters` 角色世界・`/products`、`/products/:slug` 原創商品・`/collaborations` 授權合作案例・其他：404

## 內容與素材來源（交付說明）

- 品牌文字、角色、經歷、合作案例、色彩皆取自「2027 鼠泥寶寶畫博」PDF；資料集中於 `src/data/brand.ts`、`src/data/site.ts`、`src/data/products.ts`。
- 圖片由 PDF 內嵌圖擷取並轉為 webp：`public/images/{characters,story,collab,products}`。角色為透明背景；照片為簡報截圖，解析度有限。
- 未確認資訊（商品正式名稱／價格／規格／購買連結、Instagram／Threads 網址、聯絡方式、正式品牌色碼）一律顯示「待補」，不視為官方事實。

## 仍需品牌方補充

高解析角色原稿與官方角色設定／命名、正式商品照與商品資料、購買與社群連結、合作方標誌使用許可、商業合作聯絡方式、正式 OG 分享圖、正式品牌字體與色碼。

## 備註

本分支僅為本機成果，尚未 push／部署。若 `node_modules` 是在 Windows 安裝，Linux 上需重新 `npm ci`。
