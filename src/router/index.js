import { createRouter, createWebHistory } from 'vue-router'
import { requireAuth, checkAuthStatus } from '../utils/request'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/',
            name: 'home',
            component: () => import('../views/HomeView.vue')
        },
        {
            path: '/login',
            name: 'login',
            component: () => import('../views/LoginView.vue'),
            meta: {
                guestOnly: true // 只有未登录用户才能访问
            }
        },
        {
            path: '/smart-matting',
            name: 'smart-matting',
            component: () => import('../components/SmartMatting.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/tools',
            name: 'tools',
            component: () => import('../components/EditImg.vue'),
            meta: { requiresAuth: true }
        },
        {
            path: '/register',
            name: 'register',
            component: () => import('../views/RegisterView.vue'),
            meta: { guestOnly: true }
        },
        {
            path: '/forgot-password',
            name: 'forgot-password',
            component: () => import('../views/ForgotPasswordView.vue'),
            meta: { guestOnly: true }
        },
        {
            path: '/:pathMatch(.*)*',
            name: 'not-found',
            component: () => import('../views/NotFoundView.vue')
        }
    ]
})

// 更新路由守卫
router.beforeEach((to, from, next) => {
    const isAuthenticated = checkAuthStatus()

    // 需要登录的页面
    if (to.matched.some(record => record.meta.requiresAuth)) {
        if (!isAuthenticated) {
            // 保存目标路径，登录后重定向
            next({
                path: '/login',
                query: { redirect: to.fullPath }
            })
        } else {
            next()
        }
    }
    // 只有未登录用户才能访问的页面（如登录、注册）
    else if (to.matched.some(record => record.meta.guestOnly)) {
        if (isAuthenticated) {
            // 已登录用户访问登录页面，重定向到首页
            next('/')
        } else {
            next()
        }
    }
    // 其他页面
    else {
        next()
    }
})

export default router