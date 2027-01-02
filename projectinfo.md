# Potato Mouse 專案資訊

最後更新：2026-08-25

## 專案目標

Potato Mouse V1 是品牌展示與商品展示官網。第一版採用靜態 SPA，不包含會員、購物車、金流、訂單、資料庫或後台。

## Repository

| 項目 | 設定 |
|---|---|
| GitHub | https://github.com/wl02638153/potatomouse |
| Production branch | `main` |
| Vue 專案目錄 | `brand-web/` |
| 建置規劃 | `brand_website_v1_vue3_vite_plan.md` |

## 技術架構

- Vue 3
- Vite
- TypeScript
- Vue Router
- 純 CSS
- Cloudflare Pages
- GitHub 自動部署

## 網站 Routes

| Route | 頁面 |
|---|---|
| `/` | 首頁 |
| `/about` | 品牌介紹 |
| `/products` | 商品列表 |
| `/products/:slug` | 商品詳細頁 |
| `/:pathMatch(.*)*` | 404 頁面 |

## Cloudflare Pages

| 項目 | 設定 |
|---|---|
| Pages project | `potatomouse` |
| Production URL | https://potatomouse.pages.dev |
| Git repository | `wl02638153/potatomouse` |
| Production branch | `main` |
| Root directory | `brand-web` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Automatic deployments | Enabled |
| HTTPS | Enabled |

Cloudflare 首次部署時使用的建置環境：

- Node.js `22.16.0`
- npm `10.9.2`

## SPA Route Fallback

Cloudflare Pages 的 SPA fallback 設定檔位於：

```text
brand-web/public/_redirects
```

規則：

```text
/* /index.html 200
```

此規則讓 `/about`、`/products`、`/products/:slug` 等 Vue Router routes 在直接開啟或重新整理時回到 `index.html`，再由 Vue Router 處理頁面。

## 部署紀錄

| Commit | 說明 | 結果 |
|---|---|---|
| `7865bbb` | Configure Cloudflare Pages SPA fallback | 首次 production deployment 成功 |
| `3929297` | Record Cloudflare Pages deployment | GitHub push 自動 build 與 deploy 成功 |

## 已驗證項目

2026-08-25 已確認：

- Production build 成功
- npm audit 無已知漏洞
- `https://potatomouse.pages.dev/` 回傳 HTTP 200
- `/about` 回傳 HTTP 200
- `/products` 回傳 HTTP 200
- `/products/sample-product` 回傳 HTTP 200
- 未知網址可透過 SPA fallback 回傳應用程式
- 動態商品頁正確顯示 slug
- Route title 正常更新
- 瀏覽器 Console 無錯誤或警告
- GitHub `main` push 可自動觸發 Cloudflare Pages 部署

## 本機開發

```powershell
cd brand-web
npm install
npm run dev
```

Production build：

```powershell
cd brand-web
npm run build
npm run preview
```

## 尚未完成

2026-12-30 更新：V1 本機成品已於分支 `feature/brand-site-v1` 完成（未 push、未部署），已加入 Mobile Navigation、robots.txt、sitemap.xml 與 Open Graph metadata。

- 正式商品名稱、價格、規格、商品攝影與購買連結（目前為畫博示意，標示待補）
- Instagram／Threads／購物頁正式網址
- 正式 Open Graph 分享圖
- 正式 favicon／品牌標誌待補：`favicon.svg` 目前是暫用草莓 SVG（奶油色底、草莓色，非正式標誌，Header 不放標誌）
- 桌機與手機目視 QA（容器無法執行瀏覽器）
- 自有網域購買與綁定
- 正式 Domain 的 HTTPS 與 redirect 驗證
- Wrangler CLI 登入確認
- Production QA

## 維護方式

Cloudflare、GitHub、網域、建置命令或 production URL 有異動時，需同步更新本文件與 `brand_website_v1_vue3_vite_plan.md`。
