<template>
  <div class="home-view">
    <!-- 导航栏 -->
    <nav class="navbar">
      <div class="nav-container">
        <div class="nav-logo">
          <span class="logo-text">AI图片编辑</span>
        </div>

        <!-- 用户状态 -->
        <div class="user-section">
          <!-- 未登录状态 -->
          <div v-if="!isLoggedIn" class="user-not-logged-in">
            <button class="login-btn" @click="openLoginModal">
              <span>🔑</span>
              登录/注册
            </button>
          </div>

          <!-- 已登录状态 -->
          <div v-else class="user-logged-in" ref="userLoggedIn">
            <div class="user-info" @click="toggleUserMenu">
              <img :src="avatar" :alt="username" class="user-avatar" />
              <span class="user-name">{{ username }}</span>
              <span class="user-points">⭐ {{ points }}</span>
              <span class="dropdown-arrow">▼</span>
            </div>

            <!-- 用户菜单 -->
            <div v-if="showUserMenu" class="user-menu">
              <div class="menu-header">
                <img :src="avatar" class="menu-avatar" />
                <div class="menu-user-info">
                  <div class="menu-username">{{ username }}</div>
                  <div class="menu-points">积分: {{ points }}</div>
                </div>
              </div>
              <div class="menu-divider"></div>
              <button class="menu-item" @click="showHistory">
                <span>📊</span> 历史记录
              </button>
              <button class="menu-item" @click="showPoints">
                <span>⭐</span> 我的积分
              </button>
              <button class="menu-item" @click="showSettings">
                <span>⚙️</span> 账户设置
              </button>
              <div class="menu-divider"></div>
              <button class="menu-item logout" @click="handleLogout">
                <span>🚪</span> 退出登录
              </button>
            </div>
          </div>
        </div>

        <!-- 导航链接 -->
        <div class="nav-links">
          <a href="#" class="nav-link" @click.prevent="openSmartMatting">智能抠图</a>
          <a href="#" class="nav-link" @click.prevent="openEditTools">AI工具库</a>
          <a href="#" class="nav-link">使用教程</a>
          <a href="#" class="nav-link">关于我们</a>
        </div>
      </div>
    </nav>

    <!-- 主内容区 -->
    <main class="main-content">
      <!-- 英雄区域 -->
      <section class="hero-section">
        <div class="hero-container">
          <h1 class="hero-title">专业的AI图片编辑工具</h1>
          <p class="hero-description">
            一键智能抠图、背景替换、图片修复、尺寸调整等强大功能，让图片编辑变得简单高效。
          </p>
          <div class="hero-actions">
            <button class="hero-btn primary-btn" @click="openSmartMatting">
              <span>✨</span> 开始智能抠图
            </button>
            <button class="hero-btn secondary-btn" @click="openEditTools">
              <span>🎨</span> 浏览更多工具
            </button>
          </div>
        </div>
      </section>

      <!-- 功能卡片 -->
      <section class="features-section">
        <div class="section-title">
          <h2>核心功能</h2>
          <p>满足您所有的图片编辑需求</p>
        </div>

        <div class="features-grid">
          <div class="feature-card" @click="openSmartMatting">
            <div class="feature-icon">🔍</div>
            <h3 class="feature-title">智能抠图</h3>
            <p class="feature-description">
              一键去除图片背景，精确识别主体边缘，支持批量处理。
            </p>
          </div>

          <div class="feature-card" @click="openTool('batch-white-background')">
            <div class="feature-icon">⚪</div>
            <h3 class="feature-title">白底图生成</h3>
            <p class="feature-description">
              快速为商品图片生成白色背景，适配电商平台需求。
            </p>
          </div>

          <div class="feature-card" @click="openTool('ai-background-generator')">
            <div class="feature-icon">🌈</div>
            <h3 class="feature-title">AI背景合成</h3>
            <p class="feature-description">
              智能生成各种风格的背景，让产品展示更吸引人。
            </p>
          </div>

          <div class="feature-card" @click="openTool('ai-image-restore')">
            <div class="feature-icon">🛠️</div>
            <h3 class="feature-title">图片修复</h3>
            <p class="feature-description">
              修复老照片、去除瑕疵、修复刮痕，让图片焕然一新。
            </p>
          </div>
        </div>
      </section>

      <!-- 工具快捷入口 -->
      <section class="tools-section">
        <div class="section-title">
          <h2>热门工具</h2>
          <p>点击图标快速使用</p>
        </div>

        <div class="tools-grid">
          <div
              v-for="tool in quickTools"
              :key="tool.id"
              class="tool-item"
              @click="openTool(tool.link)"
          >
            <div class="tool-icon">{{ tool.icon }}</div>
            <span class="tool-name">{{ tool.name }}</span>
          </div>
        </div>
      </section>
    </main>

    <!-- 智能抠图组件 -->
    <SmartMatting v-if="showSmartMatting" />

    <!-- 图片编辑工具库 -->
    <EditImg
        :isVisible="showEditTools"
        @close="closeEditTools"
        @selectTool="handleToolSelect"
    />

    <!-- 登录模态框 -->
    <LoginModal
        :isVisible="showLoginModal"
        @close="closeLoginModal"
        @login-success="handleLoginSuccess"
    />
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue'
import SmartMatting from '../components/SmartMatting.vue'
import EditImg from '../components/EditImg.vue'
import LoginModal from '../components/LoginModal.vue'
import { useAuth } from '../composables/useAuth'
import { useUser } from '../composables/useUser'

export default {
  name: 'HomeView',
  components: {
    SmartMatting,
    EditImg,
    LoginModal
  },
  setup() {
    // 使用认证和用户Hook
    const auth = useAuth()
    const user = useUser()

    // 直接解构需要的值
    const {
      isLoggedIn,
      username,
      email,
      phone,
      avatar,
      points,
      login,
      logout
    } = auth

    // 状态
    const showSmartMatting = ref(false)
    const showEditTools = ref(false)
    const showLoginModal = ref(false)
    const showUserMenu = ref(false)

    // 快捷工具列表
    const quickTools = ref([
      { id: 1, name: '批量去背', icon: '✂️', link: '/tw/remove-background' },
      { id: 2, name: '白底图', icon: '⚪', link: '/tw/white-background' },
      { id: 3, name: 'AI背景', icon: '🌈', link: '/tw/ai-background-generator' },
      { id: 4, name: '去水印', icon: '💧', link: '/tw/remove-image-watermark' },
      { id: 5, name: '图片翻译', icon: '🌐', link: '/tw/ai-image-translator' },
      { id: 6, name: '智能裁剪', icon: '✂️', link: '/tw/smart-crop' },
      { id: 7, name: '图片修复', icon: '🛠️', link: '/tw/ai-image-restore' },
      { id: 8, name: '格式转换', icon: '🔄', link: '/tw/format-convert' }
    ])

    // 打开智能抠图
    const openSmartMatting = () => {
      showSmartMatting.value = true
      showEditTools.value = false
    }

    // 打开编辑工具库
    const openEditTools = () => {
      showEditTools.value = true
      showSmartMatting.value = false
    }

    // 关闭编辑工具库
    const closeEditTools = () => {
      showEditTools.value = false
    }

    // 打开登录模态框
    const openLoginModal = () => {
      showLoginModal.value = true
      showUserMenu.value = false
    }

    // 关闭登录模态框
    const closeLoginModal = () => {
      showLoginModal.value = false
    }

    // 处理登录成功
    const handleLoginSuccess = (userData) => {
      showLoginModal.value = false
      console.log('登录成功，用户数据:', userData)

      // 可以添加登录成功后的其他逻辑
      // 例如：显示欢迎消息、更新用户信息等
    }

    // 切换用户菜单
    const toggleUserMenu = () => {
      showUserMenu.value = !showUserMenu.value
    }

    // 显示历史记录
    const showHistory = () => {
      showUserMenu.value = false
      const history = user.history.value
      if (history.length === 0) {
        alert('暂无历史记录')
      } else {
        alert(`您有 ${history.length} 条历史记录\n最近一条: ${history[0].tool || '未知操作'}`)
      }
    }

    // 显示积分
    const showPoints = () => {
      showUserMenu.value = false
      alert(`当前积分: ${points.value}`)
    }

    // 显示设置
    const showSettings = () => {
      showUserMenu.value = false
      alert('账户设置功能开发中...')
    }

    // 登出
    const handleLogout = () => {
      if (confirm('确定要退出登录吗？')) {
        console.log('开始登出...')
        logout()
        showUserMenu.value = false

        // 检查登出是否成功
        setTimeout(() => {
          console.log('登出后检查状态:')
          console.log('isLoggedIn:', isLoggedIn.value)
          console.log('localStorage user:', localStorage.getItem('ai-editor-user'))
          console.log('localStorage token:', localStorage.getItem('ai-editor-token'))
        }, 100)
      }
    }

    // 处理工具选择
    const handleToolSelect = (tool) => {
      console.log('选择的工具:', tool)
      closeEditTools()

      // 记录使用历史
      if (isLoggedIn.value) {
        user.addHistory({
          type: 'tool_used',
          tool: tool.title,
          timestamp: new Date().toISOString()
        })
      }

      if (tool.link) {
        window.open(tool.link, '_self')
      }
    }

    // 打开特定工具
    const openTool = (toolLink) => {
      console.log('打开工具:', toolLink)
      openEditTools()
    }

    // 点击其他地方关闭用户菜单
    const closeUserMenu = (event) => {
      const userLoggedIn = document.querySelector('.user-logged-in')
      if (userLoggedIn && !userLoggedIn.contains(event.target)) {
        showUserMenu.value = false
      }
    }

    // 生命周期
    onMounted(() => {
      console.log('HomeView 已挂载')
      console.log('初始登录状态:', isLoggedIn.value)
      console.log('初始用户数据:', auth.user.value)

      // 监听点击事件
      document.addEventListener('click', closeUserMenu)
    })

    onUnmounted(() => {
      document.removeEventListener('click', closeUserMenu)
    })

    return {
      // 认证状态
      isLoggedIn,
      username,
      email,
      phone,
      avatar,
      points,

      // 其他状态
      showSmartMatting,
      showEditTools,
      showLoginModal,
      showUserMenu,
      quickTools,

      // 方法
      openSmartMatting,
      openEditTools,
      closeEditTools,
      openLoginModal,
      closeLoginModal,
      handleLoginSuccess,
      toggleUserMenu,
      showHistory,
      showPoints,
      showSettings,
      handleLogout,
      handleToolSelect,
      openTool
    }
  }
}
</script>

<style scoped>
.home-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

/* 导航栏 */
.navbar {
  background: white;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-logo .logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #1a73e8;
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* 用户区域 */
.user-section {
  position: relative;
}

.user-not-logged-in {
  display: flex;
  align-items: center;
}

.login-btn {
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s;
}

.login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(26, 115, 232, 0.3);
}

.user-logged-in {
  position: relative;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 4px 12px;
  border-radius: 8px;
  transition: background 0.3s;
  border: 1px solid transparent;
}

.user-info:hover {
  background: #f3f4f6;
  border-color: #e5e7eb;
}

.user-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid #e5e7eb;
}

.user-name {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.user-points {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 600;
}

.dropdown-arrow {
  font-size: 10px;
  color: #6b7280;
  transition: transform 0.3s;
}

.user-info:hover .dropdown-arrow {
  transform: rotate(180deg);
}

/* 用户菜单 */
.user-menu {
  position: absolute;
  top: 100%;
  right: 0;
  margin-top: 8px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
  min-width: 220px;
  z-index: 1000;
  overflow: hidden;
  animation: slideDown 0.2s ease;
  border: 1px solid #e5e7eb;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.menu-header {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f9fafb;
}

.menu-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.menu-user-info {
  flex: 1;
}

.menu-username {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.menu-points {
  font-size: 12px;
  color: #6b7280;
  background: #e5e7eb;
  padding: 2px 8px;
  border-radius: 12px;
  display: inline-block;
}

.menu-divider {
  height: 1px;
  background: #e5e7eb;
  margin: 4px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 12px 16px;
  background: none;
  border: none;
  color: #374151;
  font-size: 14px;
  text-align: left;
  cursor: pointer;
  transition: all 0.3s;
}

.menu-item:hover {
  background: #f9fafb;
  padding-left: 20px;
}

.menu-item span {
  width: 20px;
  text-align: center;
}

.menu-item.logout {
  color: #ef4444;
}

.menu-item.logout:hover {
  background: #fee2e2;
}

/* 导航链接 */
.nav-links {
  display: flex;
  gap: 32px;
}

.nav-link {
  color: #4b5563;
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  transition: color 0.3s;
  cursor: pointer;
}

.nav-link:hover {
  color: #1a73e8;
}

/* 主内容区 */
.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* 英雄区域 */
.hero-section {
  text-align: center;
  padding: 80px 0 60px;
}

.hero-container {
  max-width: 800px;
  margin: 0 auto;
}

.hero-title {
  font-size: 48px;
  font-weight: 800;
  color: #1f2937;
  margin-bottom: 20px;
  line-height: 1.2;
}

.hero-description {
  font-size: 18px;
  color: #6b7280;
  margin-bottom: 40px;
  line-height: 1.6;
}

.hero-actions {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.hero-btn {
  padding: 16px 32px;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s;
  border: none;
}

.primary-btn {
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
}

.primary-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 10px 25px rgba(26, 115, 232, 0.3);
}

.secondary-btn {
  background: white;
  color: #1a73e8;
  border: 2px solid #1a73e8;
}

.secondary-btn:hover {
  background: #1a73e8;
  color: white;
  transform: translateY(-3px);
}

/* 功能卡片 */
.features-section {
  padding: 60px 0;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
}

.section-title h2 {
  font-size: 36px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.section-title p {
  font-size: 16px;
  color: #6b7280;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.feature-card {
  background: white;
  border-radius: 16px;
  padding: 30px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.feature-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.feature-icon {
  font-size: 48px;
  margin-bottom: 20px;
}

.feature-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 12px;
}

.feature-description {
  font-size: 14px;
  color: #6b7280;
  line-height: 1.6;
}

/* 工具快捷入口 */
.tools-section {
  padding: 60px 0 80px;
}

.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.tool-item {
  background: white;
  border-radius: 12px;
  padding: 20px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.tool-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
}

.tool-icon {
  font-size: 32px;
  margin-bottom: 10px;
}

.tool-name {
  font-size: 14px;
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .nav-links {
    display: none;
  }

  .hero-title {
    font-size: 32px;
  }

  .hero-description {
    font-size: 16px;
  }

  .hero-actions {
    flex-direction: column;
    align-items: center;
  }

  .hero-btn {
    width: 100%;
    max-width: 300px;
    justify-content: center;
  }

  .section-title h2 {
    font-size: 28px;
  }

  .features-grid {
    grid-template-columns: 1fr;
  }

  .tools-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .user-menu {
    right: -10px;
  }

  .user-name {
    display: none;
  }

  .dropdown-arrow {
    display: none;
  }
}
</style>