import { createRouter, createWebHistory } from 'vue-router'
import { setPageMeta } from './meta'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: 'Potato Mouse 鼠泥寶寶', description: 'Potato Mouse 鼠泥寶寶品牌官網。' } },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue'), meta: { title: '品牌故事｜Potato Mouse', description: 'Potato Mouse 鼠泥寶寶品牌故事與歷年活動照片。' } },
    { path: '/characters', name: 'characters', component: () => import('../views/CharactersView.vue'), meta: { title: '角色世界｜Potato Mouse', description: '認識倉鼠角色「鼠泥」。' } },
    { path: '/products', name: 'products', component: () => import('../views/ProductsView.vue'), meta: { title: '商品一覽｜Potato Mouse', description: '鼠泥寶寶原創商品一覽。' } },
    { path: '/products/:slug', name: 'product-detail', component: () => import('../views/ProductDetailView.vue'), meta: { title: '商品資訊｜Potato Mouse' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: '找不到頁面｜Potato Mouse' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  // 商品詳細頁由 ProductDetailView 自行設定 metadata
  if (to.name === 'product-detail') return
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Potato Mouse'
  const description = typeof to.meta.description === 'string' ? to.meta.description : 'Potato Mouse 鼠泥寶寶品牌官網。'
  setPageMeta(title, description, to.name === 'not-found')
})

export default router
