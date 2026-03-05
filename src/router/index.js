import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path:"/", name:"catalogoView", component:()=>import('@/views/CatalogView.vue')},
    {path:"/cart", name:"cartView", component:()=>import('@/views/CartView.vue')},
  ],
})

export default router
