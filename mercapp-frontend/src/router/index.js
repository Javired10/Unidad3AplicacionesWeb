import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('@/views/HomeView.vue')
    },
    {
      path: '/product/:id',
      name: 'product-detail',
      component: () => import('@/views/ProductDetailView.vue'),
      props: true
    },
    {
      path: '/product/new',
      name: 'product-new',
      component: () => import('@/views/ProductNewView.vue')
    },
    {
      path: '/product/:id/edit',
      name: 'product-edit',
      component: () => import('@/views/ProductEditView.vue'),
      props: true
    },
    {
      path: '/cart',
      name: 'cart',
      component: () => import('@/views/CartView.vue')  // lazy
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/AboutView.vue')  // lazy
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue')
    }
  ]
})

export default router
