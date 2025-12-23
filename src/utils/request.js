import axios from 'axios'

// 创建axios实例
const request = axios.create({
    baseURL: 'http://localhost:8080/api', // 确保这是正确的后端地址
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
    }
})

// 请求拦截器
request.interceptors.request.use(
    config => {
        // 从localStorage获取token
        const token = localStorage.getItem('token')
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
        return config
    },
    error => {
        console.error('请求配置错误:', error)
        return Promise.reject(error)
    }
)

// 响应拦截器
request.interceptors.response.use(
    response => {
        return response.data
    },
    error => {
        console.error('请求失败:', error)

        if (error.response) {
            // 服务器返回错误状态码
            switch (error.response.status) {
                case 401:
                    console.log('未授权，请重新登录')
                    localStorage.removeItem('token')
                    localStorage.removeItem('userInfo')
                    window.location.href = '/login'
                    break
                case 402:
                    console.log('积分不足')
                    break
                case 403:
                    console.log('禁止访问')
                    break
                case 404:
                    console.log('请求的资源不存在')
                    break
                case 500:
                    console.log('服务器内部错误')
                    break
                default:
                    console.log('请求错误:', error.response.status)
            }
        } else if (error.request) {
            // 请求发出但没有收到响应
            console.log('网络错误，请检查网络连接')
        } else {
            // 请求配置错误
            console.log('请求配置错误:', error.message)
        }

        return Promise.reject(error)
    }
)

export default request