import type { SocialLink } from '../types/product'

export const SITE_URL = 'https://potatomouse.pages.dev'
export const SITE_NAME = 'Potato Mouse 鼠泥寶寶'
export const TAGLINE = '小小的存在，大大的療癒'
export const ENGLISH_TAGLINE =
  'Potato Mouse hopes to be a warm, comforting shoulder to lean on, always by your side through the hustle and bustle of everyday life.'

// 正式 Instagram／Threads／購物平台網址尚未提供，待補（不自行猜測網址）。
// Threads 帳號名稱 _potato_mouse_ 取自 2027 畫博第 5 頁截圖，僅作文字顯示。
export const socialLinks: SocialLink[] = [
  { label: 'Instagram', url: 'https://www.instagram.com/_potato_mouse_/' },
  { label: 'Threads', url: 'https://www.threads.com/@_potato_mouse_' },
]

// 相關連結頁（/links）。網址已移除 Instagram 跳轉包裝與 utm／fbclid 追蹤參數。
export const linkGroups = [
  { title: '社群', items: [
    { label: 'Instagram', desc: '@_potato_mouse_｜鼠泥的日常與新消息', url: 'https://www.instagram.com/_potato_mouse_/' },
    { label: 'Threads', desc: '@_potato_mouse_｜碎碎念與小更新', url: 'https://www.threads.com/@_potato_mouse_' },
  ] },
  { title: '購買與下載', items: [
    { label: '賣貨便', desc: '7-11 賣貨便購買鼠泥商品', url: 'https://myship.7-11.com.tw/general/detail/GM2210140633022' },
    { label: 'LINE貼圖', desc: 'LINE 貼圖商店', url: 'https://store.line.me/emojishop/author/8121433/zh-Hant' },
    { label: '每月桌布', desc: '每月更新的手機／電腦桌布', url: 'https://lin.ee/OyD2q2h' },
    { label: 'ToySelect 聯名 3C 周邊', desc: 'ToySelect 拓伊聯名商品專頁', url: 'https://www.toyselect.me/pages/potatomouse' },
  ] },
]
export const THREADS_HANDLE = '_potato_mouse_'

export const navItems = [
  { to: '/', label: '首頁' },
  { to: '/about', label: '品牌故事' },
  { to: '/characters', label: '角色世界' },
  { to: '/products', label: '原創商品' },
  { to: '/collaborations', label: '合作案例' },
  { to: '/links', label: '相關連結' },
]

/**
 * 預覽版旗標：true 時顯示「待補／示意」備註（PlaceholderNote）。
 * 正式資料到位、準備上線時改為 false 即可一併隱藏。
 */
export const IS_PREVIEW = true
/** 是否顯示價格與購買／商品連結（JAC-29：目前純展示）。建置時設 VITE_SHOW_COMMERCE=true 即可還原 */
export const SHOW_COMMERCE = import.meta.env.VITE_SHOW_COMMERCE === 'true'
