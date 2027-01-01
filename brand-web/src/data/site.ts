import type { SocialLink } from '../types/product'

export const SITE_URL = 'https://potatomouse.pages.dev'
export const SITE_NAME = 'Potato Mouse 鼠泥寶寶'
export const TAGLINE = '小小的存在，大大的療癒'
export const ENGLISH_TAGLINE =
  'Potato Mouse hopes to be a warm, comforting shoulder to lean on, always by your side through the hustle and bustle of everyday life.'

// 正式 Instagram／Threads／購物平台網址尚未提供，待補（不自行猜測網址）。
// Threads 帳號名稱 _potato_mouse_ 取自 2027 畫博第 5 頁截圖，僅作文字顯示。
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', url: null },
  { label: 'Threads', url: null },
]
export const THREADS_HANDLE = '_potato_mouse_'
export const shopLink: SocialLink = { label: '購買頁面', url: null }

export const navItems = [
  { to: '/', label: '首頁' },
  { to: '/about', label: '品牌故事' },
  { to: '/characters', label: '角色世界' },
  { to: '/products', label: '原創商品' },
  { to: '/collaborations', label: '合作案例' },
]

/**
 * 預覽版旗標：true 時顯示「待補／示意」備註（PlaceholderNote）。
 * 正式資料到位、準備上線時改為 false 即可一併隱藏。
 */
export const IS_PREVIEW = true
