
// src/api/auth.js
import axios from 'axios'

// 创建axios实例
const api = axios.create({
    baseURL: 'http://localhost:8080', // 后端地址
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json'
    }
})

// 请求拦截器
api.interceptors.request.use(
    config => {
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        return Promise.reject(error)
    }
)

// 响应拦截器
api.interceptors.response.use(
    response => {
        // 统一处理响应格式
        if (response.data && response.data.code === 200) {
            return response.data.data || response.data
        } else {
            return Promise.reject(new Error(response.data.message || '请求失败'))
        }
    },
    error => {
        // 统一错误处理
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // token过期，跳转到登录页
                    localStorage.removeItem('token')
                    localStorage.removeItem('user')
                    window.location.href = '/login'
                    break
                case 403:
                    console.error('权限不足')
                    break
                case 404:
                    console.error('请求的资源不存在')
                    break
                case 500:
                    console.error('服务器错误')
                    break
                default:
                    console.error('请求错误')
            }
        }
        return Promise.reject(error)
    }
)

// 登录接口
export const login = async (loginRequest) => {
    try {
        const response = await api.post('/api/auth/login', loginRequest)
        // 保存token到localStorage
        if (response.token) {
            localStorage.setItem('token', response.token)

            // 获取用户信息
            const userInfo = await getProfile()
            return {
                success: true,
                user: userInfo,
                token: response.token
            }
        }
        return { success: true, user: response }
    } catch (error) {
        console.error('登录失败:', error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || '登录失败'
        }
    }
}

// 注册接口
export const register = async (registerRequest) => {
    try {
        const response = await api.post('/api/auth/register', registerRequest)
        // 注册成功后自动登录
        if (response.token) {
            localStorage.setItem('token', response.token)

            // 获取用户信息
            const userInfo = await getProfile()
            return {
                success: true,
                user: userInfo,
                token: response.token
            }
        }
        return { success: true, user: response }
    } catch (error) {
        console.error('注册失败:', error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || '注册失败'
        }
    }
}

// 获取用户信息
export const getProfile = async () => {
    try {
        const token = localStorage.getItem('token')
        if (!token) {
            return null
        }

        const response = await api.get('/api/auth/profile')
        localStorage.setItem('user', JSON.stringify(response))
        return response
    } catch (error) {
        console.error('获取用户信息失败:', error)
        localStorage.removeItem('token')
        return null
    }
}

// 微信登录
export const wechatLogin = async () => {
    try {
        const response = await api.get('/api/auth/wechat/login')
        return response
    } catch (error) {
        console.error('微信登录失败:', error)
        throw error
    }
}

// QQ登录
export const qqLogin = async () => {
    try {
        const response = await api.get('/api/auth/qq/login')
        return response
    } catch (error) {
        console.error('QQ登录失败:', error)
        throw error
    }
}

// 忘记密码
export const forgotPassword = async (emailOrPhone) => {
    try {
        const response = await api.post('/api/auth/forgot-password', {
            account: emailOrPhone
        })
        return { success: true, data: response }
    } catch (error) {
        console.error('忘记密码请求失败:', error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || '请求失败'
        }
    }
}

// 发送验证码
export const sendVerificationCode = async (phone) => {
    try {
        const response = await api.post('/api/auth/send-code', { phone })
        return { success: true, data: response }
    } catch (error) {
        console.error('发送验证码失败:', error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || '发送失败'
        }
    }
}

// 验证码登录
export const verificationLogin = async (phone, code) => {
    try {
        const response = await api.post('/api/auth/login/verification', {
            phone,
            code
        })

        if (response.token) {
            localStorage.setItem('token', response.token)

            // 获取用户信息
            const userInfo = await getProfile()
            return {
                success: true,
                user: userInfo,
                token: response.token
            }
        }
        return { success: true, user: response }
    } catch (error) {
        console.error('验证码登录失败:', error)
        return {
            success: false,
            message: error.response?.data?.message || error.message || '登录失败'
        }
    }
}

export default api