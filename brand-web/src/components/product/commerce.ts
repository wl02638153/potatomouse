import { defineAsyncComponent } from 'vue'

/**
 * 價格／購買按鈕元件。VITE_SHOW_COMMERCE 不為 'true' 時為 null，
 * 建置時整段被移除，dist 內不會含價格／購買連結字樣（JAC-29）。
 */
const on = import.meta.env.VITE_SHOW_COMMERCE === 'true'
export const ProductPrice = on ? defineAsyncComponent(() => import('./ProductPrice.vue')) : null
export const ProductActions = on ? defineAsyncComponent(() => import('./ProductActions.vue')) : null
