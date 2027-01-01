import type { Product, ProductSpec } from '../types/product'

/**
 * 商品資料來源：2027 鼠泥寶寶畫博「原創商品」頁所列的商品類型與示意照片。
 * 正式名稱、售價、規格、購買連結尚未提供，一律為待補（price/purchaseUrl = null），
 * 圖片為簡報截圖，正式上線前請替換為商品攝影。
 */
const pendingSpecs = (): ProductSpec[] => [
  { label: '尺寸', value: null },
  { label: '材質', value: null },
  { label: '顏色', value: null },
]

export const products: Product[] = [
  {
    slug: 'plush',
    name: '鼠泥寶寶絨毛公仔',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '絨毛',
    description: '圓潤柔軟的鼠泥寶寶絨毛造型，色彩柔和，陪你度過每個忙碌的日常。',
    price: null,
    images: [{ src: '/images/products/plush-pair.webp', alt: '兩隻穿著粉色與藍色小配件的鼠泥寶寶絨毛公仔' }],
    purchaseUrl: null,
    visible: true,
    featured: true,
    placeholder: true,
  },
  {
    slug: 'drink-bag',
    name: '飲料提袋',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '提袋',
    description: '帶著小天使翅膀的鼠泥寶寶造型飲料提袋，日常手搖飲也能很療癒。',
    price: null,
    images: [{ src: '/images/products/drink-bag.webp', alt: '搭配飲料杯使用、帶有小天使翅膀的鼠泥寶寶飲料提袋' }],
    purchaseUrl: null,
    visible: true,
    featured: true,
    placeholder: true,
  },
  {
    slug: 'keycap-charm',
    name: 'DIY 鍵帽吊飾',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '吊飾',
    description: '粉彩色動物造型鍵帽，可自由搭配成專屬吊飾。',
    price: null,
    images: [{ src: '/images/products/keycap-charm.webp', alt: '四顆粉彩動物圖案鍵帽組成的迷你鍵盤吊飾，附星星造型扣環，周圍散放著更多可替換的鍵帽' }],
    purchaseUrl: null,
    visible: true,
    featured: true,
    placeholder: true,
  },
  {
    slug: 'card-holder',
    name: '磁吸卡夾',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '卡套',
    description: '可收納喜愛小卡的鼠泥寶寶造型卡夾，附珠鍊吊掛。',
    price: null,
    images: [{ src: '/images/products/card-holder.webp', alt: '米色與粉色的鼠泥寶寶造型卡夾' }],
    purchaseUrl: null,
    visible: true,
    featured: true,
    placeholder: true,
  },
  {
    slug: 'phone-case-card',
    name: '磁吸手機配件',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '手機配件',
    description: '磁吸式設計的手機配件，把喜歡的小卡與鼠泥寶寶一起帶著走。',
    price: null,
    images: [{ src: '/images/products/phone-case-card.webp', alt: '手機殼上吸附著小卡與鼠泥寶寶配件' }],
    purchaseUrl: null,
    visible: true,
    placeholder: true,
  },
  {
    slug: 'coin-purse',
    name: '零錢包',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '提袋',
    description: '圓滾滾的鼠泥寶寶造型零錢包，小小一個很好收納。',
    price: null,
    images: [{ src: '/images/products/coin-purse.webp', alt: '放在椅子上的鼠泥寶寶造型零錢包' }],
    purchaseUrl: null,
    visible: true,
    featured: true,
    placeholder: true,
  },
  {
    slug: 'hair-clips',
    name: '髮夾',
    nameIsTemporary: true,
    specs: pendingSpecs(),
    category: '髮飾',
    description: '柔和色系的鼠泥寶寶髮夾，日常造型的可愛重點。',
    price: null,
    images: [{ src: '/images/products/hair-clips.webp', alt: '透明盤中的粉彩色鼠泥寶寶髮夾' }],
    purchaseUrl: null,
    visible: true,
    placeholder: true,
  },
]

export const visibleProducts = products.filter((p) => p.visible)
export const featuredProducts = visibleProducts.filter((p) => p.featured).slice(0, 4)
export const findProduct = (slug: string) => visibleProducts.find((p) => p.slug === slug)
export const formatPrice = (p: number | null) => (p === null ? '價格待補' : `NT$ ${p.toLocaleString('zh-TW')}`)

export const productCategories = [...new Set(visibleProducts.map((p) => p.category))]
/** 詳情頁推薦：同分類優先，不足再補其他商品，最多 3 筆 */
export const relatedProducts = (slug: string, limit = 3) => {
  const cur = findProduct(slug)
  const others = visibleProducts.filter((p) => p.slug !== slug)
  const same = others.filter((p) => p.category === cur?.category)
  return [...same, ...others.filter((p) => !same.includes(p))].slice(0, limit)
}
