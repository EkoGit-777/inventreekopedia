import { createRouter, createWebHistory } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title: string,
  }
}
const routes = [
  {
    path: '/',
    component: () => import('../layouts/layout-dashboard.vue'),
    children: [
      {
        path: '/',
        name: 'dashboard',
        meta: { title: 'Dashboard' },
        component: () => import('../views/dashboard-page.vue'),
      },
      {
        path: '/inventory',
        name: 'inventory',
        meta: { title: 'Inventory' },
        component: () => import('../views/inventory-page.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

router.beforeEach((to, from, next) => {
  if (to.name == 'search'){
    document.title = 'Search result for ' + to.params.search
  }else if (to.meta.title != from.meta.title) {
    document.title = to.meta.title + ' - Chat anonymously and have fun'
  }
  next()
})

export default router
