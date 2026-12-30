import type { SocialLink } from '../types/product'

export const SITE_URL = 'https://potatomouse.pages.dev'
export const SITE_NAME = 'Potato Mouse 鼠泥寶寶'
export const TAGLINE = '小小的存在，大大的療癒'
export const ENGLISH_TAGLINE =
  'Potato Mouse hopes to be a warm, comforting shoulder to lean on, always by your side through the hustle and bustle of everyday life.'

// 正式 Instagram／購物平台網址尚未提供，待補（不自行猜測帳號）。
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', url: null },
  { label: 'Threads', url: null },
]
export const shopLink: SocialLink = { label: '購買頁面', url: null }

export const navItems = [
  { to: '/', label: '首頁' },
  { to: '/about', label: '品牌介紹' },
  { to: '/products', label: '商品' },
]
