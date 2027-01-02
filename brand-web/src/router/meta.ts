function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

const SITE = 'https://potatomouse.pages.dev'
const OG_IMAGE = `${SITE}/images/brand/og-cover.png`
const OG_ALT = '天空藍條紋背景上的 Potato Mouse 鼠泥寶寶字樣與標語「小小的存在，大大的療癒」'

/** noindex=true 輸出 meta robots noindex（找不到頁面、商品詳情頁：商品資料未經品牌方核實前不索引，JAC-42）。 */
export function setPageMeta(title: string, description: string, noindex = false) {
  document.title = title
  const meta = (name: string, prop = false) => () => {
    const m = document.createElement('meta')
    m.setAttribute(prop ? 'property' : 'name', name)
    return m
  }
  // canonical 與 og:url 皆以正式網域 + 目前路徑（不含 query／hash）
  const url = SITE + location.pathname
  upsert('meta[name="description"]', meta('description'), 'content', description)
  upsert('meta[property="og:title"]', meta('og:title', true), 'content', title)
  upsert('meta[property="og:description"]', meta('og:description', true), 'content', description)
  upsert('meta[property="og:url"]', meta('og:url', true), 'content', url)
  upsert('meta[property="og:locale"]', meta('og:locale', true), 'content', 'zh_TW')
  upsert('meta[property="og:image"]', meta('og:image', true), 'content', OG_IMAGE)
  upsert('meta[property="og:image:width"]', meta('og:image:width', true), 'content', '1200')
  upsert('meta[property="og:image:height"]', meta('og:image:height', true), 'content', '630')
  upsert('meta[property="og:image:alt"]', meta('og:image:alt', true), 'content', OG_ALT)
  upsert('meta[name="twitter:title"]', meta('twitter:title'), 'content', title)
  upsert('meta[name="twitter:description"]', meta('twitter:description'), 'content', description)
  upsert('meta[name="twitter:image"]', meta('twitter:image'), 'content', OG_IMAGE)
  upsert(
    'link[rel="canonical"]',
    () => {
      const l = document.createElement('link')
      l.setAttribute('rel', 'canonical')
      return l
    },
    'href',
    url,
  )
  upsert('meta[name="robots"]', meta('robots'), 'content', noindex ? 'noindex' : 'index,follow')
}
