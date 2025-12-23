import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAuthStore = defineStore('auth', () => {
    const token = ref(localStorage.getItem('token') || '')
    const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))

    const isAuthenticated = computed(() => !!token.value)
    const userName = computed(() => user.value?.username || '')
    const userPoints = computed(() => user.value?.points || 0)

    function login(userData) {
        token.value = 'demo-token'
        user.value = {
            id: 1,
            username: userData.username,
            points: 100
        }
        localStorage.setItem('token', token.value)
        localStorage.setItem('user', JSON.stringify(user.value))
    }

    function logout() {
        token.value = ''
        user.value = null
        localStorage.removeItem('token')
        localStorage.removeItem('user')
    }

    return {
        token,
        user,
        isAuthenticated,
        userName,
        userPoints,
        login,
        logout
    }
})