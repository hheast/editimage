import axios from 'axios'
import { useAuthStore } from '@/stores/auth'

// 创建axios实例
const request = axios.create({
    baseURL: '/api',
    timeout: 30000
})

// 请求拦截器
request.interceptors.request.use(
    config => {
        const authStore = useAuthStore()
        if (authStore.token) {
            config.headers.Authorization = authStore.token
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器
request.interceptors.response.use(
    response => {
        return response.data
    },
    error => {
        if (error.response?.status === 401) {
            const authStore = useAuthStore()
            authStore.logout()
            window.location.href = '/login'
        }
        return Promise.reject(error)
    }
)

// 认证相关API
export const authAPI = {
    login: (data) => request.post('/auth/login', data),
    register: (data) => request.post('/auth/register', data),
    getProfile: () => request.get('/auth/profile'),
    wechatLogin: () => request.get('/auth/wechat/login'),
    qqLogin: () => request.get('/auth/qq/login')
}

// 图片处理API
export const imageAPI = {
    upload: (formData) => request.post('/images/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    process: (data) => request.post('/images/process', data),
    matting: (formData) => request.post('/images/matting', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    }),
    getMyImages: () => request.get('/images/my-images'),
    deleteImage: (id) => request.delete(`/images/${id}`)
}

export default request