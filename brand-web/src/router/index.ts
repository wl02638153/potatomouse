import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: 'Potato Mouse｜品牌官網' } },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue'), meta: { title: '品牌介紹｜Potato Mouse' } },
    { path: '/products', name: 'products', component: () => import('../views/ProductsView.vue'), meta: { title: '商品一覽｜Potato Mouse' } },
    { path: '/products/:slug', name: 'product-detail', component: () => import('../views/ProductDetailView.vue'), meta: { title: '商品資訊｜Potato Mouse' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: '找不到頁面｜Potato Mouse' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  document.title = typeof to.meta.title === 'string' ? to.meta.title : 'Potato Mouse'
})

export default router
