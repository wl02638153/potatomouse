export interface ProductSpec {
  label: string
  value: string | null
}

export interface Product {
  slug: string
  /** 商品名稱（不含「暫名」字樣；是否暫名見 nameIsTemporary） */
  name: string
  /** true = 正式名稱尚未確認，畫面加註「暫名」 */
  nameIsTemporary: boolean
  /** 規格；value 為 null 時顯示「待補」，嚴禁填入估值 */
  specs: ProductSpec[]
  category: string
  description: string
  /** 單位：新台幣；null = 待補，不顯示為正式售價 */
  price: number | null
  images: { src: string; alt: string }[]
  /** 外部購買連結；null = 待補 */
  purchaseUrl: string | null
  visible: boolean
  featured?: boolean
  /** true = 圖片／資料為品牌簡報示意，尚非正式商品資料 */
  placeholder: boolean
}

export interface SocialLink {
  label: string
  /** null = 待補正式網址 */
  url: string | null
}
