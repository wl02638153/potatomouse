# Potato Mouse Brand Website

品牌展示與商品展示官網，使用 Vue 3、Vite、TypeScript 與 Vue Router。

## 開發

```sh
npm install
npm run dev
```

本機網址預設為 `http://localhost:5173`。

## Production build

```sh
npm run build
npm run preview
```

建置產物會輸出至 `dist/`。

## Routes

- `/`：首頁
- `/about`：品牌介紹
- `/products`：商品列表
- `/products/:slug`：商品詳細頁
- 其他網址：404 頁面
