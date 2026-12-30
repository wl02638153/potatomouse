function upsert(selector: string, create: () => HTMLElement, attr: string, value: string) {
  let el = document.head.querySelector<HTMLElement>(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  el.setAttribute(attr, value)
}

export function setPageMeta(title: string, description: string, noindex = false) {
  document.title = title
  const meta = (name: string, prop = false) => () => {
    const m = document.createElement('meta')
    m.setAttribute(prop ? 'property' : 'name', name)
    return m
  }
  upsert('meta[name="description"]', meta('description'), 'content', description)
  upsert('meta[property="og:title"]', meta('og:title', true), 'content', title)
  upsert('meta[property="og:description"]', meta('og:description', true), 'content', description)
  upsert('meta[property="og:url"]', meta('og:url', true), 'content', location.origin + location.pathname)
  upsert('meta[name="robots"]', meta('robots'), 'content', noindex ? 'noindex' : 'index,follow')
}
