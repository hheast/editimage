<template>
  <div v-if="user" class="user-profile">
    <!-- 用户头像和基本信息 -->
    <div class="profile-header">
      <div class="avatar-container">
        <img :src="user.avatar" :alt="user.username" class="avatar" />
        <div class="avatar-badge" v-if="user.points">⭐ {{ user.points }}</div>
      </div>
      <div class="profile-info">
        <h3 class="username">{{ user.username }}</h3>
        <p class="user-email" v-if="user.email">{{ user.email }}</p>
        <p class="user-phone" v-if="user.phone">{{ user.phone }}</p>
      </div>
    </div>

    <!-- 用户操作菜单 -->
    <div class="profile-menu">
      <button class="menu-item" @click="handleMenuItem('history')">
        <span class="menu-icon">📊</span>
        <span class="menu-text">历史记录</span>
      </button>
      <button class="menu-item" @click="handleMenuItem('points')">
        <span class="menu-icon">⭐</span>
        <span class="menu-text">我的积分</span>
        <span class="points-badge" v-if="user.points">{{ user.points }}</span>
      </button>
      <button class="menu-item" @click="handleMenuItem('settings')">
        <span class="menu-icon">⚙️</span>
        <span class="menu-text">账户设置</span>
      </button>
      <button class="menu-item logout-item" @click="logout">
        <span class="menu-icon">🚪</span>
        <span class="menu-text">退出登录</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['logout', 'menu-click'])

const handleMenuItem = (item) => {
  emit('menu-click', item)
}

const logout = () => {
  emit('logout')
}
</script>

<style scoped>
.user-profile {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  max-width: 320px;
}

.profile-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.avatar-container {
  position: relative;
}

.avatar {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid #e5e7eb;
}

.avatar-badge {
  position: absolute;
  bottom: -4px;
  right: -4px;
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  min-width: 40px;
  text-align: center;
}

.profile-info {
  flex: 1;
}

.username {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.user-email,
.user-phone {
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 2px;
}

.profile-menu {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: #f9fafb;
  border: none;
  border-radius: 12px;
  color: #374151;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  text-align: left;
}

.menu-item:hover {
  background: #f3f4f6;
  transform: translateX(4px);
}

.menu-icon {
  font-size: 20px;
  width: 24px;
  text-align: center;
}

.menu-text {
  flex: 1;
}

.points-badge {
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
  padding: 4px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
  min-width: 40px;
  text-align: center;
}

.logout-item {
  color: #ef4444;
}

.logout-item:hover {
  background: #fee2e2;
}
</style>