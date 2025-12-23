import { ref, computed } from 'vue'

// 用户数据管理
export function useUser() {
    // 操作历史
    const history = ref([])

    // 加载历史记录
    const loadHistory = () => {
        try {
            const savedHistory = localStorage.getItem('user-operation-history')
            if (savedHistory) {
                history.value = JSON.parse(savedHistory)
            }
        } catch (error) {
            console.error('加载历史记录失败:', error)
            history.value = []
        }
    }

    // 初始化加载历史
    loadHistory()

    // 添加历史记录
    const addHistory = (record) => {
        const newRecord = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            ...record
        }

        history.value.unshift(newRecord)

        // 限制历史记录数量
        if (history.value.length > 100) {
            history.value = history.value.slice(0, 100)
        }

        // 保存到localStorage
        localStorage.setItem('user-operation-history', JSON.stringify(history.value))

        return newRecord
    }

    // 计算属性
    const recentHistory = computed(() => {
        return history.value.slice(0, 10)
    })

    const todayHistory = computed(() => {
        const today = new Date().toDateString()
        return history.value.filter(record =>
            new Date(record.timestamp).toDateString() === today
        )
    })

    const totalOperations = computed(() => {
        return history.value.length
    })

    // 清除历史记录
    const clearHistory = () => {
        history.value = []
        localStorage.removeItem('user-operation-history')
    }

    // 按类型过滤
    const filterByType = (type) => {
        return history.value.filter(record => record.type === type)
    }

    // 获取积分历史
    const getPointHistory = () => {
        try {
            return JSON.parse(localStorage.getItem('point-history') || '[]')
        } catch (error) {
            return []
        }
    }

    return {
        // 历史记录
        history,
        recentHistory,
        todayHistory,
        totalOperations,

        // 方法
        addHistory,
        clearHistory,
        filterByType,
        getPointHistory
    }
}