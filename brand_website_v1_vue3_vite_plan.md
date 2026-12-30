# 品牌官網 V1 MVP 建置計畫

> 目標：先完成一個「品牌展示 + 商品展示」的正式官網。  
> 技術方向：**Vue 3 + Vite + TypeScript + GitHub + Cloudflare**  
> 核心原則：**先上線、先展示品牌與商品，不先做商城後端。**

---

# 1. V1 目標

第一版只需要完成：

- 品牌首頁
- 品牌介紹
- 商品列表
- 商品詳細頁
- 外部購買連結
- 手機版
- 基礎 SEO
- 自有網域
- GitHub 版本控制
- Cloudflare 自動部署

第一版不做：

- 會員
- 登入
- 購物車
- Checkout
- 金流
- 訂單
- 庫存
- 後台
- Database
- D1
- R2
- CRM
- 優惠券

---

# 2. V1 最終網站結構

```text
/
首頁

/about
品牌介紹

/products
商品列表

/products/:slug
商品詳細頁
```

網站流程：

```text
Instagram / Google / 直接進站
              ↓
           品牌首頁
              ↓
          商品列表
              ↓
         商品詳細頁
              ↓
          立即購買
              ↓
     蝦皮 / Etsy / 其他平台
```

---

# 3. 技術架構

```text
Local Development
      │
      ▼
Vue 3 + Vite + TypeScript
      │
      ├─ Vue Router
      ├─ Components
      ├─ Static Product Data
      └─ Static Images
      │
      ▼
GitHub
      │
      │ git push
      ▼
Cloudflare Build / Deploy
      │
      ▼
Static Website
      │
      ├─ HTML
      ├─ CSS
      ├─ JavaScript
      └─ Images
      │
      ▼
yourbrand.com
```

使用技術：

- Vue 3
- Vite
- TypeScript
- Vue Router
- CSS / Tailwind CSS（待決定）
- GitHub
- Cloudflare
- Static Assets

---

# 4. Phase 1 — 開發環境

## Task

- [ ] 安裝 Node.js
- [x] 確認 Node.js 版本（v24.13.1）

```bash
node -v
```

- [x] 確認 npm（11.8.0）

```bash
npm -v
```

- [x] 安裝 Git
- [x] 確認 Git（2.53.0.windows.1）

```bash
git --version
```

- [ ] 確認 Wrangler 可使用

```bash
npx wrangler --version
```

- [ ] 登入 Cloudflare

```bash
npx wrangler login
```

- [ ] 確認 Cloudflare 帳號

```bash
npx wrangler whoami
```

## Completion Gate

- [x] Node.js 正常
- [x] npm 正常
- [x] Git 正常
- [ ] Wrangler 正常
- [ ] Cloudflare CLI 已登入

---

# 5. Phase 2 — 建立 Vue 3 + Vite + TypeScript 專案

## 建立專案

建議：

```bash
npm create vite@latest brand-web -- --template vue-ts
```

進入專案：

```bash
cd brand-web
```

安裝相依套件：

```bash
npm install
```

啟動本機開發：

```bash
npm run dev
```

## Task

- [x] 建立 Vue 3 + Vite 專案
- [x] 使用 TypeScript template
- [x] 執行 `npm install`
- [x] 執行 `npm run dev`
- [x] 瀏覽器可正常開啟首頁
- [ ] 確認 HMR 正常
- [x] 確認 TypeScript 正常

## Completion Gate

- [x] Vue 3 正常執行
- [x] Vite Dev Server 正常
- [x] TypeScript 正常
- [x] 本機首頁正常

---

# 6. Phase 3 — 安裝基礎套件

## Vue Router

```bash
npm install vue-router
```

- [x] 安裝 Vue Router
- [x] 建立 Router
- [x] 設定基本 Routes
- [x] 確認頁面切換正常

## CSS 方案

- [x] 決定 CSS 方案
  - [ ] Tailwind CSS
  - [ ] SCSS
  - [ ] CSS Modules
  - [x] 純 CSS

第一版原則：

> 不要為了技術完整度加入不必要的 UI Framework。

---

# 7. Phase 4 — 專案目錄

建議：

```text
src/
├─ assets/
├─ components/
│  ├─ layout/
│  ├─ common/
│  └─ product/
├─ views/
│  ├─ HomeView.vue
│  ├─ AboutView.vue
│  ├─ ProductsView.vue
│  ├─ ProductDetailView.vue
│  └─ NotFoundView.vue
├─ router/
│  └─ index.ts
├─ data/
│  └─ products.ts
├─ styles/
├─ types/
│  └─ product.ts
├─ App.vue
└─ main.ts

public/
├─ images/
│  ├─ brand/
│  └─ products/
├─ favicon.ico
├─ robots.txt
└─ sitemap.xml
```

## Task

- [x] 建立 `components/`
- [x] 建立 `components/layout/`
- [x] 建立 `components/common/`
- [x] 建立 `components/product/`
- [x] 建立 `views/`
- [x] 建立 `router/`
- [x] 建立 `data/`
- [x] 建立 `styles/`
- [x] 建立 `types/`
- [x] 建立 `public/images/brand`
- [x] 建立 `public/images/products`

---

# 8. Phase 5 — Vue Router

## Routes

預計：

```text
/
→ HomeView

/about
→ AboutView

/products
→ ProductsView

/products/:slug
→ ProductDetailView

/:pathMatch(.*)*
→ NotFoundView
```

## Task

- [x] 建立 `router/index.ts`
- [x] 首頁 Route
- [x] About Route
- [x] Products Route
- [x] Product Detail Route
- [x] 404 Route
- [x] RouterLink 正常
- [ ] Browser refresh route 正常

## 特別注意

Vue SPA 部署到 Cloudflare 後，需要確認：

```text
/products/example
```

重新整理頁面時仍能正確回到：

```text
index.html
```

避免直接出現 404。

---

# 9. Phase 6 — 全站 Layout

第一版共用 Layout：

```text
Header
↓
Router View
↓
Footer
```

## Task

- [ ] 建立 Header
- [ ] 建立 Logo 區域
- [ ] Desktop Navigation
- [ ] Mobile Navigation
- [ ] 建立 Footer
- [ ] Instagram / 社群連結
- [ ] Router View Layout
- [ ] Global Style
- [ ] Responsive 基礎完成

---

# 10. Phase 7 — 首頁

建議首頁：

```text
Hero
↓
品牌簡介
↓
精選商品
↓
Shop / Instagram CTA
↓
Footer
```

## Task

- [ ] Hero 主視覺
- [ ] 品牌 Logo
- [ ] 品牌名稱
- [ ] 品牌標語
- [ ] 品牌簡介
- [ ] 精選商品 3～6 個
- [ ] Shop CTA
- [ ] Instagram CTA
- [ ] Desktop 版調整
- [ ] Mobile 版調整

## 首頁暫時不要做

- Blog
- FAQ
- 複雜動畫
- 會員
- 購物車
- 過多 Section

---

# 11. Phase 8 — 品牌介紹頁

網址：

```text
/about
```

建議內容：

```text
品牌 Logo
↓
品牌故事
↓
品牌理念
↓
品牌形象圖片
↓
Instagram / Shop CTA
```

## Task

- [ ] 建立 `AboutView.vue`
- [ ] 品牌故事
- [ ] 品牌理念
- [ ] 品牌圖片
- [ ] CTA
- [ ] Mobile Responsive

---

# 12. Phase 9 — 商品資料

第一版不用 Database。

使用：

```text
src/data/products.ts
```

## Product Type

例如：

```ts
export interface Product {
  slug: string
  name: string
  price: number
  description: string
  images: string[]
  category?: string
  purchaseUrl: string
  visible?: boolean
}
```

## 商品資料範例

```ts
export const products = [
  {
    slug: "drink-bag",
    name: "飲料提袋",
    price: 450,
    description: "療癒可愛的日常飲料提袋",
    images: [
      "/images/products/drink-bag-01.webp",
      "/images/products/drink-bag-02.webp"
    ],
    category: "bag",
    purchaseUrl: "https://...",
    visible: true
  }
]
```

## Task

- [ ] 定義 Product Type
- [ ] 建立 `products.ts`
- [ ] 商品 slug
- [ ] 商品名稱
- [ ] 商品價格
- [ ] 商品介紹
- [ ] 商品圖片
- [ ] 商品分類
- [ ] 外部購買 URL
- [ ] visible / 下架欄位

---

# 13. Phase 10 — 商品列表頁

網址：

```text
/products
```

## Task

- [ ] 建立 `ProductsView.vue`
- [ ] Product Grid
- [ ] Product Card Component
- [ ] 商品圖片
- [ ] 商品名稱
- [ ] 商品價格
- [ ] 商品卡片連至詳細頁
- [ ] Desktop Grid
- [ ] Mobile Grid
- [ ] 圖片比例統一

第一版暫時不做：

- Filter
- Search
- Sort
- Pagination
- Infinite Scroll

除非商品數量已經明顯需要。

---

# 14. Phase 11 — 商品詳細頁

網址：

```text
/products/:slug
```

例如：

```text
/products/drink-bag
```

頁面：

```text
商品圖片

商品名稱

價格

商品說明

立即購買
    ↓
外部商城
```

## Task

- [ ] 建立 `ProductDetailView.vue`
- [ ] 從 Router 取得 `slug`
- [ ] 根據 slug 找商品
- [ ] 商品圖片
- [ ] 商品名稱
- [ ] 售價
- [ ] 商品描述
- [ ] 商品細節
- [ ] 外部購買按鈕
- [ ] 返回商品列表
- [ ] Mobile Responsive
- [ ] 商品不存在時顯示 Not Found

## 可選 Components

- [ ] ProductGallery.vue
- [ ] ImageCarousel.vue

第一版只在真正需要時加入。

---

# 15. Phase 12 — 圖片最佳化

第一版圖片直接放：

```text
public/images/
```

## Task

- [ ] Hero 圖片最佳化
- [ ] 商品圖片最佳化
- [ ] 不使用超大原始圖片
- [ ] 優先使用 WebP / AVIF
- [ ] 設定 image alt
- [ ] Lazy Loading
- [ ] 商品圖片比例一致
- [ ] Mobile 圖片正常

第一版不需要 R2。

---

# 16. Phase 13 — 基礎 SEO

Vue 3 + Vite 第一版為 SPA，因此 SEO 能力比 SSG / SSR 架構弱。

V1 先完成必要項目：

- [ ] `index.html` Title
- [ ] Meta Description
- [ ] Favicon
- [ ] Open Graph Title
- [ ] Open Graph Description
- [ ] Open Graph Image
- [ ] robots.txt
- [ ] sitemap.xml
- [ ] HTML `lang="zh-Hant"`
- [ ] 圖片 alt
- [ ] Heading 結構正常

## 可選

如果希望不同 Route 有不同 Title / Description：

- [ ] 使用 Router meta 管理頁面 metadata
- [ ] 評估 `@vueuse/head` / Unhead

## V1 SEO 原則

第一版重點仍是：

> 品牌展示 + 商品展示 + 正式上線。

若未來自然搜尋流量變重要，再重新評估：

- SSG
- SSR
- Nuxt
- Prerender

不在 V1 階段提前搬框架。

---

# 17. Phase 14 — GitHub

## Task

- [ ] 建立 GitHub Repository
- [ ] 設定 `.gitignore`
- [ ] Initial Commit
- [ ] Push 到 GitHub
- [ ] `main` 作為 production branch

建議：

```bash
git add .
git commit -m "Initial brand website"
git push
```

---

# 18. Phase 15 — Production Build

執行：

```bash
npm run build
```

Vite 預設輸出：

```text
dist/
```

## Task

- [x] Build 成功
- [x] 確認 `dist/`
- [x] 確認 HTML
- [x] 確認 CSS
- [x] 確認 JS Bundle
- [ ] 確認 Images

本機 Preview：

```bash
npm run preview
```

- [ ] Preview 正常

---

# 19. Phase 16 — Cloudflare 第一次部署

部署內容：

```text
dist/
```

## Task

- [x] 建立 Cloudflare 專案
- [x] 設定 Build Command：

```text
npm run build
```

- [x] 設定 Build Output：

```text
dist
```

- [x] 第一次 Deploy 成功
- [x] 取得 Cloudflare 測試網址（https://potatomouse.pages.dev）
- [x] 網站可以公開開啟
- [x] HTTPS 正常
- [x] 首頁正常
- [x] About 正常
- [x] Products 正常
- [x] Product Detail 正常
- [ ] 圖片正常
- [x] SPA Route fallback 正常

---

# 20. Phase 17 — GitHub 自動部署

目標：

```text
Local
↓
git push
↓
GitHub
↓
Cloudflare Build
↓
npm run build
↓
dist/
↓
Production
```

## Task

- [x] Cloudflare 連接 GitHub
- [x] Production Branch 設為 `main`
- [x] Build Command 設定完成
- [x] Build Output 設定完成
- [x] Push 一次測試 Commit
- [x] Cloudflare 自動 Build 成功
- [x] Cloudflare 自動 Deploy 成功

---

# 21. Phase 18 — 自有網域

## Task

- [ ] 決定正式 Domain
- [ ] 檢查 Domain 是否可購買
- [ ] 購買 Domain
- [ ] Cloudflare DNS 設定完成
- [ ] 綁定 Custom Domain
- [ ] HTTPS 正常
- [ ] 決定 `www` 或 apex domain
- [ ] Redirect 設定完成
- [ ] sitemap 更新正式 Domain
- [ ] OG URL 更新正式 Domain

---

# 22. Phase 19 — 上線前 QA

## Desktop

- [ ] Chrome
- [ ] Edge
- [ ] 其他瀏覽器基本確認

## Mobile

- [ ] iPhone / Safari
- [ ] Android / Chrome
- [ ] Header
- [ ] Mobile Menu
- [ ] 商品列表
- [ ] 商品詳細頁
- [ ] 外部購買 CTA

## Content

- [ ] 商品名稱
- [ ] 商品價格
- [ ] 商品圖片
- [ ] 品牌文字
- [ ] 外部商城連結
- [ ] Instagram 連結
- [ ] 無錯字

## Technical

- [ ] Console 無重大錯誤
- [ ] SPA route refresh 正常
- [ ] 404 行為正常
- [ ] HTTPS 正常
- [ ] sitemap 正常
- [ ] robots.txt 正常
- [ ] Lighthouse 基本檢查

---

# 23. V1 Definition of Done

以下全部完成，就視為品牌官網 V1 正式完成：

- [ ] 自有 Domain
- [ ] HTTPS
- [ ] 首頁完成
- [ ] 品牌介紹頁完成
- [ ] 商品列表完成
- [ ] 商品詳細頁完成
- [ ] 可以導流到外部商城購買
- [ ] Desktop 正常
- [ ] Mobile 正常
- [ ] 基礎 SEO 完成
- [ ] GitHub Repository 建立
- [ ] Cloudflare 自動部署完成
- [ ] Production QA 完成

---

# 24. V1 完成後會得到什麼

```text
yourbrand.com

首頁
│
├─ 品牌主視覺
├─ 品牌簡介
└─ 精選商品

/about
│
└─ 品牌故事

/products
│
├─ 商品 A
├─ 商品 B
├─ 商品 C
└─ 商品 D

/products/product-a
│
├─ 圖片
├─ 名稱
├─ 價格
├─ 商品介紹
└─ 立即購買
        ↓
  蝦皮 / Etsy / 其他商城
```

同時具備：

- Vue 3 + Vite + TypeScript 專案
- Vue Router
- 自有品牌網域
- HTTPS
- Cloudflare CDN / Hosting
- 基礎 SEO
- GitHub 版本控制
- 自動 Build / Deploy
- 手機 Responsive
- 商品展示能力
- 品牌展示能力

---

# 25. 暫時不要做的功能

V1 完成以前，原則上不要做：

- [ ] Backend API
- [ ] Database
- [ ] Cloudflare D1
- [ ] Cloudflare R2
- [ ] Login
- [ ] Member
- [ ] Cart
- [ ] Checkout
- [ ] Payment
- [ ] Order
- [ ] Inventory
- [ ] Coupon
- [ ] CRM
- [ ] Admin Dashboard
- [ ] SSR
- [ ] SSG migration

除非第一版需求發生明確變化。

---

# 26. Future — V1.5

V1 上線後，有實際需求再做：

- Lookbook
- FAQ
- Blog / News
- Analytics
- 商品分類
- Product Filter
- Search
- Route-level SEO 強化
- Prerender
- Structured Data
- Product Schema
- Cloudflare R2

---

# 27. Future — SEO 架構重評估

如果未來自然搜尋變成主要流量來源，再評估：

```text
目前
Vue 3 + Vite SPA
      │
      ▼
是否 SEO 已成為重要瓶頸？
      │
 ┌────┴────┐
 │         │
否         是
│          │
維持       評估
Vue SPA    Nuxt / SSG / SSR / Prerender
```

不要在 V1 尚未上線以前提前進行框架遷移。

---

# 28. Future — V2 商城

只有確定需要站內交易時再啟動：

```text
Vue 3
   │
   ▼
Backend API
   │
 ┌─┼─────────────┐
 ▼ ▼             ▼
DB Object Store Payment
```

未來可能包含：

- Cart
- Checkout
- Payment
- Orders
- Members
- Inventory
- Coupons
- Logistics
- 電子發票
- CRM

Backend 是否使用 Cloudflare Workers / D1 / R2：

> 到 V2 再重新評估，不在 V1 鎖死。

---

# 29. 目前建議優先順序

```text
P0
├─ Node
├─ Git
├─ Wrangler
└─ Cloudflare Login

P1
├─ Vue 3
├─ Vite
├─ TypeScript
└─ Local Dev

P2
├─ Vue Router
├─ Layout
├─ Header
├─ Footer
└─ Responsive

P3
├─ Homepage
├─ About
├─ Products
└─ Product Detail

P4
├─ Images
└─ 基礎 SEO

P5
├─ GitHub
├─ Cloudflare Deploy
└─ CI/CD

P6
├─ Domain
└─ QA

DONE
↓
V1 上線
```

---

# 30. Current Sprint

目前先完成：

- [x] `node -v`
- [x] `npm -v`
- [x] `git --version`
- [ ] `npx wrangler --version`
- [ ] `npx wrangler login`
- [x] 建立 Vue 3 + Vite + TypeScript Project
- [x] `npm install`
- [x] `npm run dev`
- [x] 安裝 Vue Router
- [x] 建立基本 Routes
- [x] 第一次 `npm run build` 成功

---

# 31. Architecture Review Checklist

每完成一個階段，重新確認：

- [ ] 是否仍符合「品牌展示 + 商品展示」？
- [ ] 是否提前加入不需要的 Backend？
- [ ] 是否提前加入會員 / Cart / Payment？
- [ ] 是否新增不必要的第三方套件？
- [ ] 是否增加固定月費？
- [ ] Vue SPA 是否仍足以滿足目前 SEO 需求？
- [ ] Mobile UX 是否正常？
- [ ] 是否有頁面重新整理造成 Router 404？
- [ ] 圖片是否過大？
- [ ] Cloudflare 部署流程是否仍簡單？
- [ ] 下一階段是否真的有必要？

---

# 32. Progress Log

## 2026-12-30（本機成品，分支 feature/brand-site-v1，未 push、未部署）

### Completed

- 完成 Layout、Header（含手機選單）、Footer 與全站視覺系統（`src/style.css`，純 CSS）
- 完成首頁、品牌介紹、資料驅動商品列表／詳細頁與友善 404（`src/data/products.ts`、`src/data/site.ts`）
- 品牌介紹與經歷依「2027 鼠泥寶寶畫博」整理；時間軸已對照 PDF 第 3–4 頁原圖修正年份分組
- 商品圖取自畫博「原創商品」頁示意照，標示為「示意圖」；名稱、價格、規格、購買連結皆待補
- 新增 robots.txt、sitemap.xml、Open Graph metadata；沿用既有 `_redirects` SPA fallback
- `npm run build` 通過；preview 下各路由與靜態檔案 HTTP 200

### 排查紀錄

- 容器內 git 回報 dubious ownership：改用單次 `git -c safe.directory=...`，未改全域設定
- 容器無 PDF 工具：以暫存目錄的 pdfjs-dist 抽字，並渲染頁面圖片核對版面
- 無法產生瀏覽器截圖：Chromium 缺系統函式庫且無 root／apt 軟體源，需在可用瀏覽器的環境補截圖與手機版目視 QA

### Still TODO（待補）

- 正式商品名稱、價格、規格、商品攝影與購買連結
- Instagram／Threads／購物頁正式網址
- 正式 Open Graph 分享圖（目前暫用吉祥物圖）
- 正式 favicon／品牌標誌待補：`favicon.svg` 已改為暫用草莓 SVG（非正式標誌）；QA 截圖見 `docs/preview-shots/`
- 2026-12-30 已用 headless Chromium 檢查桌機 1280 與手機 390 各頁（無橫向捲動、無 console 錯誤、手機選單可開關），仍建議實機 QA

---

## 2026-08-25

### Completed

- 已確定 V1 只做品牌展示 + 商品展示
- 已取消 Astro 作為 V1 技術架構
- 已建立 `brand-web` Vue 3 + Vite + TypeScript 專案
- 已安裝 Vue Router 並建立首頁、品牌、商品、商品詳細與 404 路由
- 已完成首次本機開發伺服器與 production build 驗證
- 已連接 GitHub 與 Cloudflare Pages 自動部署
- 已完成首次 production deployment：`https://potatomouse.pages.dev`
- 已驗證首頁、品牌、商品、動態商品與 SPA fallback 路由

### In Progress

- 正式品牌內容、商品資料與圖片整理

### Next

- 加入正式品牌內容、商品資料與圖片
- 完成全站 Layout 與 Mobile Navigation
- 決定並綁定自有網域

### Blockers

- 無

---

# 33. Decision Log

| 日期 | 決策 | 原因 |
|---|---|---|
| 2026-08-25 | V1 只做品牌展示 + 商品展示 | 降低第一版開發量，優先上線 |
| 2026-08-25 | V1 改採 Vue 3 + Vite + TypeScript | 先使用熟悉且單純的 SPA 技術棧 |
| 2026-08-25 | 不使用 Astro | V1 先降低架構複雜度，SEO 架構未來再評估 |
| 2026-08-25 | 使用 Vue Router | 管理首頁、品牌頁、商品列表與商品詳細頁 |
| 2026-08-25 | 使用 Cloudflare | 固定成本低、適合 Static Website |
| 2026-08-25 | 商品資料先使用本地 TypeScript | 第一版不需要 Database |
| 2026-08-25 | 圖片先使用 Static Assets | 第一版不需要 R2 |
| 2026-08-25 | 購買導流至外部平台 | 第一版不處理金流與訂單 |
| 2026-12-30 | 內部受眾設定採用較新的品牌企劃：25–45 歲、女 80%／男 20%、客單價 NT$500–3,000；「2027 鼠泥寶寶畫博」第 6 頁的 18–44 歲、女 87%／男 13%、NT$400–3,000 視為舊版資料 | 使用者於 2026-12-30 指定以較新企劃為準。僅供內部規劃，不放入官網公開文案，網站展示內容未更動 |

---

# 34. Change Log

| 日期 | 修改內容 |
|---|---|
| 2026-08-25 | 建立品牌官網 V1 MVP 簡化版 |
| 2026-08-25 | 技術架構由 Astro + Vue 3 改為 Vue 3 + Vite + TypeScript |
| 2026-12-30 | 完成 V1 本機成品：Layout、手機選單、四種頁面、SEO 基礎檔（未部署） |

---

# 35. 文件維護規則

每次完成 Task 後：

1. 將 `- [ ]` 改成 `- [x]`
2. 更新 `Progress Log`
3. 確認目前 Phase 是否完成
4. 重新檢查下一個 Phase
5. 執行 `Architecture Review Checklist`
6. 檢查是否有不必要的功能提前加入
7. 若技術方向改變，更新 `Decision Log`
8. 若流程變更，更新 `Change Log`

核心原則：

> **V1 只專注品牌展示與商品展示。**

> **Vue 3 + Vite + TypeScript 優先保持簡單。**

> **能不做 Backend 就先不做 Backend。**

> **先讓網站正式上線，再根據真實需求擴充。**
