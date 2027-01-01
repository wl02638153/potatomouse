import { createRouter, createWebHistory } from 'vue-router'
import { setPageMeta } from './meta'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: () => import('../views/HomeView.vue'), meta: { title: 'Potato Mouse 鼠泥寶寶｜療癒系倉鼠角色品牌', description: '小小的存在，大大的療癒。認識圓滾滾的倉鼠角色鼠泥寶寶，瀏覽原創商品、授權合作與品牌故事。' } },
    { path: '/about', name: 'about', component: () => import('../views/AboutView.vue'), meta: { title: '品牌故事｜Potato Mouse', description: '鼠泥寶寶以「可愛、治癒、有趣」為品牌核心，了解角色故事、品牌理念與經歷。' } },
    { path: '/characters', name: 'characters', component: () => import('../views/CharactersView.vue'), meta: { title: '角色世界｜Potato Mouse', description: '認識樂觀貪吃的倉鼠「鼠泥」：角色特徵、各種模樣與品牌色彩。' } },
    { path: '/collaborations', name: 'collaborations', component: () => import('../views/CollaborationsView.vue'), meta: { title: '授權合作案例｜Potato Mouse', description: 'LINE 購物、Toyselec 拓伊、宏匯廣場、林市製衣、Smile 拍貼、雨之情等鼠泥寶寶授權合作案例。' } },
    { path: '/links', name: 'links', component: () => import('../views/LinksView.vue'), meta: { title: '相關連結｜Potato Mouse', description: '鼠泥寶寶 Instagram、Threads、賣貨便、LINE 貼圖、每月桌布與 ToySelect 聯名周邊連結。' } },
    { path: '/products', name: 'products', component: () => import('../views/ProductsView.vue'), meta: { title: '商品一覽｜Potato Mouse', description: '鼠泥寶寶原創商品：零錢包、飲料提袋、磁吸卡夾、髮夾、鍵帽吊飾與絨毛公仔。' } },
    { path: '/products/:slug', name: 'product-detail', component: () => import('../views/ProductDetailView.vue'), meta: { title: '商品資訊｜Potato Mouse' } },
    { path: '/:pathMatch(.*)*', name: 'not-found', component: () => import('../views/NotFoundView.vue'), meta: { title: '找不到頁面｜Potato Mouse' } },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

router.afterEach((to) => {
  // 商品詳細頁由 ProductDetailView 自行設定 metadata
  if (to.name === 'product-detail') return
  const title = typeof to.meta.title === 'string' ? to.meta.title : 'Potato Mouse'
  const description = typeof to.meta.description === 'string' ? to.meta.description : '小小的存在，大大的療癒。Potato Mouse 鼠泥寶寶品牌官網。'
  setPageMeta(title, description, to.name === 'not-found')
})

export default router
