import { ref, computed } from 'vue'

export function useAuth() {
    // 用户状态
    const user = ref(null)
    const token = ref('')

    // 从localStorage加载用户数据
    const loadUserFromStorage = () => {
        try {
            const savedUser = localStorage.getItem('ai-editor-user')
            if (savedUser) {
                user.value = JSON.parse(savedUser)
            }
            const savedToken = localStorage.getItem('ai-editor-token')
            if (savedToken) {
                token.value = savedToken
            }
        } catch (error) {
            console.error('加载用户数据失败:', error)
        }
    }

    // 计算属性
    const isLoggedIn = computed(() => !!user.value && !!token.value)
    const username = computed(() => user.value?.username || '')
    const email = computed(() => user.value?.email || '')
    const phone = computed(() => user.value?.phone || '')
    const avatar = computed(() => user.value?.avatar || '')
    const points = computed(() => user.value?.points || 0)

    // 初始化
    loadUserFromStorage()

    // 保存用户数据
    const saveUserToStorage = () => {
        if (user.value) {
            localStorage.setItem('ai-editor-user', JSON.stringify(user.value))
        }
        if (token.value) {
            localStorage.setItem('ai-editor-token', token.value)
        }
    }

    // 登录
    const login = async (loginData) => {
        try {
            // 模拟API请求
            await new Promise(resolve => setTimeout(resolve, 1000))

            // 创建用户数据
            const userData = {
                id: Date.now(),
                username: loginData.username || '用户' + Date.now().toString().slice(-4),
                email: loginData.email || '',
                phone: loginData.phone || '',
                avatar: loginData.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${Date.now()}`,
                points: 100,
                role: 'user',
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            }

            const authToken = `token-${Date.now()}`

            user.value = userData
            token.value = authToken

            saveUserToStorage()

            console.log('登录成功:', userData)

            return { success: true, user: userData, token: authToken }

        } catch (error) {
            console.error('登录失败:', error)
            return { success: false, message: '登录失败' }
        }
    }

    // 登出
    const logout = () => {
        console.log('执行登出')

        const oldUser = user.value
        user.value = null
        token.value = ''

        localStorage.removeItem('ai-editor-user')
        localStorage.removeItem('ai-editor-token')

        console.log('登出成功，用户状态已清除')

        return { success: true }
    }

    // 更新积分
    const updatePoints = async (change, reason = '') => {
        if (!user.value) {
            return { success: false, message: '用户未登录' }
        }

        try {
            const newPoints = Math.max(0, user.value.points + change)
            user.value.points = newPoints

            saveUserToStorage()

            return { success: true, points: newPoints }

        } catch (error) {
            return { success: false, message: '积分更新失败' }
        }
    }

    // 第三方登录
    const socialLogin = async (provider) => {
        try {
            await new Promise(resolve => setTimeout(resolve, 1000))

            const userData = {
                id: Date.now(),
                username: provider === 'wechat' ? '微信用户' : 'QQ用户',
                avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${provider}`,
                points: 30,
                role: 'user',
                provider,
                createdAt: new Date().toISOString(),
                lastLogin: new Date().toISOString()
            }

            const authToken = `token-${provider}-${Date.now()}`

            user.value = userData
            token.value = authToken

            saveUserToStorage()

            return { success: true, user: userData, token: authToken }

        } catch (error) {
            return { success: false, message: '第三方登录失败' }
        }
    }

    // 更新用户信息
    const updateUser = async (updates) => {
        if (!user.value) {
            return { success: false, message: '用户未登录' }
        }

        try {
            user.value = { ...user.value, ...updates }
            saveUserToStorage()
            return { success: true, user: user.value }
        } catch (error) {
            return { success: false, message: '更新失败' }
        }
    }

    return {
        // 状态
        user,
        token,
        isLoggedIn,

        // 用户信息
        username,
        email,
        phone,
        avatar,
        points,

        // 方法
        login,
        logout,
        updatePoints,
        socialLogin,
        updateUser
    }
}