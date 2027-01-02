import type { SocialLink } from '../types/product'

export const SITE_URL = 'https://potatomouse.pages.dev'
export const SITE_NAME = 'Potato Mouse 鼠泥寶寶'
export const TAGLINE = '小小的存在，大大的療癒'
export const ENGLISH_TAGLINE =
  'Potato Mouse hopes to be a warm, comforting shoulder to lean on, always by your side through the hustle and bustle of everyday life.'

// JAC-38：社群網址、購買／下載外連皆尚未由品牌方核實，公開頁一律不輸出（不猜測網址）。
// 原資料保留於版本紀錄（commit 129030b），核實後再恢復。
export const socialLinks: SocialLink[] = []

export const navItems = [
  { to: '/', label: '首頁' },
  { to: '/about', label: '品牌故事' },
  { to: '/characters', label: '角色世界' },
  { to: '/products', label: '原創商品' },
]

/**
 * 預覽版旗標：僅控制預覽用的「示意圖／暫名」標註顯示，不代表可公開。
 * 待補／未核實內容（角色設定、合作與社群宣稱、外連等）已逐項自原始碼與資料移除，不靠此旗標隱藏；
 * 只改此旗標不會使網站達到可公開狀態。公開前須由品牌方逐項核實並經 CTO／QA 驗收，
 * 再另行決定此旗標（JAC-40）。目前須維持 true。
 */
export const IS_PREVIEW = true
/** 是否顯示價格與購買／商品連結（JAC-29：目前純展示）。建置時設 VITE_SHOW_COMMERCE=true 即可還原 */
export const SHOW_COMMERCE = import.meta.env.VITE_SHOW_COMMERCE === 'true'

