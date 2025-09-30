import { createRouter, createWebHistory } from 'vue-router'
import homepageView from '../views/homepage/index.vue'
import SettingView from '../views/setting/index.vue'
import userView from '../views/user/index.vue'
import articleView from '../views/article/index.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/homepage',
      name: 'homepage',
      component: homepageView
    },
    {
      path: '/setting',
      name: 'setting',
      component: SettingView
    },
    {
      path: '/user',
      name: 'user',
      component: userView
    },
    {
      path: '/article',
      name: 'article',
      component: articleView
    }
  ]
})

export default router
