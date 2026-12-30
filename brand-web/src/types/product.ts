export interface Product {
  slug: string
  /** 商品名稱；官方正式名稱待補時以「（暫名）」標示 */
  name: string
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
