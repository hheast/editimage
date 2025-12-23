<template>
  <div class="login-view">
    <!-- 背景装饰 -->
    <div class="background-pattern"></div>
    <div class="background-blur"></div>

    <!-- 返回首页按钮 -->
    <button class="back-to-home" @click="goToHome">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
        <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      返回首页
    </button>

    <!-- 主登录容器 -->
    <div class="login-container">
      <!-- 左侧欢迎区域 -->
      <div class="welcome-section">
        <div class="welcome-content">
          <div class="logo">
            <div class="logo-icon">🎨</div>
            <h1 class="logo-text">AI图片编辑</h1>
          </div>

          <div class="welcome-text">
            <h2 class="welcome-title">欢迎回来！</h2>
            <p class="welcome-description">
              登录您的账户，解锁所有AI图片编辑功能
            </p>
          </div>

          <!-- 特色功能展示 -->
          <div class="features-showcase">
            <div class="feature-item">
              <div class="feature-icon">✨</div>
              <div class="feature-info">
                <h4>智能抠图</h4>
                <p>一键去除背景，精确识别主体</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">🎯</div>
              <div class="feature-info">
                <h4>AI背景合成</h4>
                <p>智能生成各种风格背景</p>
              </div>
            </div>

            <div class="feature-item">
              <div class="feature-icon">🛡️</div>
              <div class="feature-info">
                <h4>专业工具</h4>
                <p>批量处理，高效完成工作</p>
              </div>
            </div>
          </div>

          <!-- 统计数据 -->
          <div class="stats">
            <div class="stat-item">
              <div class="stat-number">10万+</div>
              <div class="stat-label">用户信任</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">100万+</div>
              <div class="stat-label">图片处理</div>
            </div>
            <div class="stat-item">
              <div class="stat-number">99.9%</div>
              <div class="stat-label">准确率</div>
            </div>
          </div>
        </div>
      </div>

      <!-- 右侧登录表单 -->
      <div class="login-section">
        <!-- 登录表单容器 -->
        <div class="form-container">
          <!-- 登录标题 -->
          <div class="form-header">
            <h2 class="form-title">登录账户</h2>
            <p class="form-subtitle">请选择登录方式</p>
          </div>

          <!-- 登录方式切换 -->
          <div class="login-methods-tabs">
            <div
                class="methods-tabs"
                :style="{ '--active-tab': activeMethod }"
            >
              <button
                  class="method-tab"
                  :class="{ 'active': activeMethod === 0 }"
                  @click="activeMethod = 0"
              >
                密码登录
              </button>
              <button
                  class="method-tab"
                  :class="{ 'active': activeMethod === 1 }"
                  @click="activeMethod = 1"
              >
                验证码登录
              </button>
              <button
                  class="method-tab"
                  :class="{ 'active': activeMethod === 2 }"
                  @click="activeMethod = 2"
              >
                第三方登录
              </button>
            </div>
          </div>

          <!-- 密码登录表单 -->
          <form
              v-if="activeMethod === 0"
              @submit.prevent="handlePasswordLogin"
              class="login-form"
          >
            <div class="form-group">
              <label for="account" class="form-label">
                <span class="label-text">邮箱/手机号</span>
              </label>
              <div class="input-wrapper">
                <input
                    id="account"
                    v-model="account"
                    type="text"
                    placeholder="请输入邮箱或手机号"
                    class="form-input"
                    :class="{ 'error': errors.account }"
                    @focus="clearError('account')"
                />
                <div v-if="errors.account" class="error-message">
                  {{ errors.account }}
                </div>
              </div>
            </div>

            <div class="form-group">
              <label for="password" class="form-label">
                <span class="label-text">密码</span>
                <a
                    href="#"
                    class="forgot-password"
                    @click.prevent="showForgotPassword = true"
                >
                  忘记密码？
                </a>
              </label>
              <div class="input-wrapper">
                <div class="password-input">
                  <input
                      id="password"
                      v-model="password"
                      :type="showPassword ? 'text' : 'password'"
                      placeholder="请输入密码"
                      class="form-input"
                      :class="{ 'error': errors.password }"
                      @focus="clearError('password')"
                  />
                  <button
                      type="button"
                      class="password-toggle"
                      @click="showPassword = !showPassword"
                  >
                    <svg v-if="showPassword" width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M12 5C5 5 1 12 1 12C1 12 5 19 12 19C19 19 23 12 23 12C23 12 19 5 12 5Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                    <svg v-else width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <path d="M17.94 17.94C16.2306 19.243 14.1491 19.9649 12 20C5 20 1 12 1 12C2.24389 9.6819 3.96914 7.65661 6.06 6.06M9.9 4.24C10.5883 4.07888 11.2931 3.99834 12 4C19 4 23 12 23 12C22.393 13.1356 21.6691 14.2048 20.84 15.19M14.12 14.12C13.8454 14.4148 13.5141 14.6512 13.1462 14.8151C12.7782 14.9791 12.3809 15.0673 11.9781 15.0744C11.5753 15.0815 11.1752 15.0074 10.8016 14.8565C10.4281 14.7056 10.0887 14.4811 9.80385 14.1962C9.51897 13.9113 9.29439 13.5719 9.14351 13.1984C8.99262 12.8249 8.91853 12.4247 8.92563 12.0219C8.93274 11.6191 9.02091 11.2219 9.18488 10.8539C9.34884 10.4859 9.58525 10.1547 9.88 9.88" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
                  </button>
                </div>
                <div v-if="errors.password" class="error-message">
                  {{ errors.password }}
                </div>
              </div>
            </div>

            <div class="form-group remember-me">
              <label class="checkbox-label">
                <input
                    v-model="rememberMe"
                    type="checkbox"
                    class="checkbox-input"
                />
                <span class="checkbox-text">记住我</span>
              </label>
            </div>

            <button
                type="submit"
                class="login-button"
                :disabled="isLoggingIn"
            >
              <span v-if="isLoggingIn" class="button-loading">
                <svg class="loading-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
                </svg>
                登录中...
              </span>
              <span v-else>立即登录</span>
            </button>
          </form>

          <!-- 验证码登录表单 -->
          <form
              v-else-if="activeMethod === 1"
              @submit.prevent="handleVerificationLogin"
              class="login-form"
          >
            <div class="form-group">
              <label for="phone" class="form-label">
                <span class="label-text">手机号</span>
              </label>
              <div class="input-wrapper">
                <input
                    id="phone"
                    v-model="phone"
                    type="tel"
                    placeholder="请输入手机号"
                    class="form-input"
                    :class="{ 'error': errors.phone }"
                    @focus="clearError('phone')"
                />
                <div v-if="errors.phone" class="error-message">
                  {{ errors.phone }}
                </div>
              </div>
            </div>

            <div class="form-group">
              <label for="verificationCode" class="form-label">
                <span class="label-text">验证码</span>
              </label>
              <div class="input-wrapper">
                <div class="verification-input">
                  <input
                      id="verificationCode"
                      v-model="verificationCode"
                      type="text"
                      placeholder="请输入验证码"
                      class="form-input"
                      :class="{ 'error': errors.verificationCode }"
                      @focus="clearError('verificationCode')"
                      maxlength="6"
                  />
                  <button
                      type="button"
                      class="send-code-button"
                      :disabled="isSendingCode || countdown > 0"
                      @click="sendVerificationCode"
                  >
                    <span v-if="isSendingCode">发送中...</span>
                    <span v-else-if="countdown > 0">{{ countdown }}秒后重试</span>
                    <span v-else>获取验证码</span>
                  </button>
                </div>
                <div v-if="errors.verificationCode" class="error-message">
                  {{ errors.verificationCode }}
                </div>
              </div>
            </div>

            <button
                type="submit"
                class="login-button"
                :disabled="isLoggingIn"
            >
              <span v-if="isLoggingIn" class="button-loading">
                <svg class="loading-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
                </svg>
                登录中...
              </span>
              <span v-else>立即登录</span>
            </button>
          </form>

          <!-- 第三方登录 -->
          <div v-else class="social-login-section">
            <div class="social-login-info">
              <p class="social-info-text">选择以下方式快速登录</p>
              <p class="social-info-subtext">无需注册，一键登录</p>
            </div>

            <div class="social-buttons-grid">
              <button
                  class="social-button wechat"
                  @click="socialLogin('wechat')"
              >
                <div class="social-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M9.2 16.4C8.6 15.8 7.7 15.8 7.1 16.4L4.9 18.6C4.3 19.2 4.3 20.1 4.9 20.7C5.5 21.3 6.4 21.3 7 20.7L9.2 18.5C9.8 17.9 9.8 17 9.2 16.4Z" fill="#07C160"/>
                    <path d="M14.8 7.6C15.4 8.2 16.3 8.2 16.9 7.6L19.1 5.4C19.7 4.8 19.7 3.9 19.1 3.3C18.5 2.7 17.6 2.7 17 3.3L14.8 5.5C14.2 6.1 14.2 7 14.8 7.6Z" fill="#07C160"/>
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.388 2.84767 16.5794 4.27741 18.2774C4.37498 18.3891 4.39135 18.5511 4.31939 18.6811C4.24744 18.8112 4.1017 18.8827 3.95491 18.8596C2.39597 18.6028 0.976046 17.8562 0 16.8C0 16.8 0.9 16 2 15C3.1 14 4 13 4 12C4 10.9 3.1 10 2 10C2.9 9 4 8 4 7C4 6 3 5 2 5C2 5 4 7 6 7C8 7 9 6 10 5C10 5 12 7 14 7C16 7 17 6 18 5C19 4 20 3 20 3C20 3 19 4 18 5C17 6 16 7 16 8C16 9 15 10 14 11C13 12 12 13 12 14C12 15 13 16 14 17C15 18 16 19 16 20C16 21 15 22 14 22H12Z" fill="#07C160"/>
                  </svg>
                </div>
                <span class="social-name">微信登录</span>
              </button>

              <button
                  class="social-button qq"
                  @click="socialLogin('qq')"
              >
                <div class="social-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" fill="#1D6FA3"/>
                    <path d="M12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5Z" fill="white"/>
                    <path d="M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7Z" fill="#1D6FA3"/>
                  </svg>
                </div>
                <span class="social-name">QQ登录</span>
              </button>

              <button
                  class="social-button weibo"
                  @click="socialLogin('weibo')"
              >
                <div class="social-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M22 12C22 6.477 17.523 2 12 2S2 6.477 2 12s4.477 10 10 10 10-4.477 10-10z" fill="#E6162D"/>
                    <path d="M16.5 7.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3z" fill="#FFF"/>
                    <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" fill="#FFF"/>
                  </svg>
                </div>
                <span class="social-name">微博登录</span>
              </button>

              <button
                  class="social-button github"
                  @click="socialLogin('github')"
              >
                <div class="social-icon">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.026A9.564 9.564 0 0 1 12 6.844c.85.004 1.705.114 2.504.336 1.909-1.295 2.747-1.026 2.747-1.026.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.338-.012 2.419-.012 2.747 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" fill="#333"/>
                  </svg>
                </div>
                <span class="social-name">GitHub</span>
              </button>
            </div>

            <div class="social-login-note">
              <p>使用第三方登录，即表示您同意我们的</p>
              <p>
                <a href="#" class="link">用户协议</a> 和
                <a href="#" class="link">隐私政策</a>
              </p>
            </div>
          </div>

          <!-- 注册链接 -->
          <div class="register-section">
            <span class="register-text">还没有账户？</span>
            <a
                href="#"
                class="register-link"
                @click.prevent="switchToRegister"
            >
              立即注册
            </a>
          </div>

          <!-- 服务条款 -->
          <div class="terms-section">
            <p class="terms-text">
              登录即表示您同意我们的
              <a href="#" class="terms-link">服务条款</a>
              和
              <a href="#" class="terms-link">隐私政策</a>
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- 忘记密码模态框 -->
    <transition name="fade">
      <div v-if="showForgotPassword" class="forgot-password-modal-overlay" @click.self="closeForgotPassword">
        <div class="forgot-password-modal">
          <button class="close-button" @click="closeForgotPassword">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>

          <div class="forgot-password-form">
            <h3 class="modal-title">找回密码</h3>
            <p class="modal-subtitle">请输入您的邮箱或手机号以重置密码</p>

            <form @submit.prevent="handleForgotPassword">
              <div class="form-group">
                <label for="resetAccount" class="form-label">
                  <span class="label-text">邮箱/手机号</span>
                </label>
                <div class="input-wrapper">
                  <input
                      id="resetAccount"
                      v-model="resetAccount"
                      type="text"
                      placeholder="请输入邮箱或手机号"
                      class="form-input"
                      :class="{ 'error': forgotPasswordErrors.account }"
                  />
                  <div v-if="forgotPasswordErrors.account" class="error-message">
                    {{ forgotPasswordErrors.account }}
                  </div>
                </div>
              </div>

              <div class="form-actions">
                <button
                    type="button"
                    class="cancel-button"
                    @click="closeForgotPassword"
                >
                  取消
                </button>
                <button
                    type="submit"
                    class="submit-button"
                    :disabled="isResettingPassword"
                >
                  <span v-if="isResettingPassword" class="button-loading">
                    <svg class="loading-spinner" width="20" height="20" viewBox="0 0 24 24" fill="none">
                      <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
                    </svg>
                    发送中...
                  </span>
                  <span v-else>发送重置链接</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </transition>

    <!-- 底部信息 -->
    <footer class="login-footer">
      <div class="footer-content">
        <p class="footer-text">© 2024 AI图片编辑工具. 保留所有权利.</p>
        <div class="footer-links">
          <a href="#" class="footer-link">关于我们</a>
          <a href="#" class="footer-link">帮助中心</a>
          <a href="#" class="footer-link">隐私政策</a>
          <a href="#" class="footer-link">服务条款</a>
          <a href="#" class="footer-link">联系我们</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '../composables/useAuth'

const router = useRouter()
const { login } = useAuth()

// 登录方式
const activeMethod = ref(0)

// 表单数据
const account = ref('')
const password = ref('')
const phone = ref('')
const verificationCode = ref('')
const rememberMe = ref(true)
const showPassword = ref(false)

// 忘记密码相关
const showForgotPassword = ref(false)
const resetAccount = ref('')

// 状态
const isLoggingIn = ref(false)
const isSendingCode = ref(false)
const countdown = ref(0)
const isResettingPassword = ref(false)

// 错误信息
const errors = reactive({
  account: '',
  password: '',
  phone: '',
  verificationCode: ''
})

const forgotPasswordErrors = reactive({
  account: ''
})

// 验证规则
const validationRules = {
  account: {
    required: true,
    message: '请输入邮箱或手机号'
  },
  password: {
    required: true,
    minLength: 6,
    message: '密码长度至少6位'
  },
  phone: {
    required: true,
    pattern: /^1[3-9]\d{9}$/,
    message: '请输入正确的手机号'
  },
  verificationCode: {
    required: true,
    pattern: /^\d{6}$/,
    message: '请输入6位验证码'
  }
}

// 清空错误
const clearError = (field) => {
  if (errors[field]) {
    errors[field] = ''
  }
}

// 验证表单
const validateForm = (formType = 'password') => {
  let isValid = true
  const fields = {}

  if (formType === 'password') {
    fields.account = account.value
    fields.password = password.value

    if (!fields.account.trim()) {
      errors.account = validationRules.account.message
      isValid = false
    }

    if (!fields.password) {
      errors.password = validationRules.password.message
      isValid = false
    } else if (fields.password.length < validationRules.password.minLength) {
      errors.password = validationRules.password.message
      isValid = false
    }
  } else {
    fields.phone = phone.value
    fields.verificationCode = verificationCode.value

    if (!fields.phone) {
      errors.phone = validationRules.phone.message
      isValid = false
    } else if (!validationRules.phone.pattern.test(fields.phone)) {
      errors.phone = validationRules.phone.message
      isValid = false
    }

    if (!fields.verificationCode) {
      errors.verificationCode = validationRules.verificationCode.message
      isValid = false
    } else if (!validationRules.verificationCode.pattern.test(fields.verificationCode)) {
      errors.verificationCode = validationRules.verificationCode.message
      isValid = false
    }
  }

  return isValid
}

// 发送验证码
const sendVerificationCode = async () => {
  if (!phone.value) {
    errors.phone = '请输入手机号'
    return
  }

  if (!validationRules.phone.pattern.test(phone.value)) {
    errors.phone = validationRules.phone.message
    return
  }

  isSendingCode.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1000))

    countdown.value = 60
    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)

    console.log('验证码已发送到:', phone.value)

  } catch (error) {
    console.error('发送验证码失败:', error)
    errors.phone = '发送验证码失败，请重试'
  } finally {
    isSendingCode.value = false
  }
}

// 密码登录
const handlePasswordLogin = async () => {
  if (!validateForm('password')) return

  isLoggingIn.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))

    const userData = {
      id: 1,
      username: account.value.includes('@') ? account.value.split('@')[0] : '用户',
      email: account.value.includes('@') ? account.value : '',
      phone: account.value.includes('@') ? '' : account.value,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + account.value,
      points: 100,
      isLoggedIn: true
    }

    if (rememberMe.value) {
      localStorage.setItem('rememberMe', 'true')
    }

    login(userData)

    // 重定向到首页或原始页面
    const redirect = router.currentRoute.value.query.redirect || '/'
    router.push(redirect)

  } catch (error) {
    console.error('登录失败:', error)
    errors.account = '账号或密码错误'
  } finally {
    isLoggingIn.value = false
  }
}

// 验证码登录
const handleVerificationLogin = async () => {
  if (!validateForm('verification')) return

  isLoggingIn.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))

    const userData = {
      id: 2,
      username: '用户_' + phone.value.slice(-4),
      phone: phone.value,
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + phone.value,
      points: 50,
      isLoggedIn: true
    }

    login(userData)

    const redirect = router.currentRoute.value.query.redirect || '/'
    router.push(redirect)

  } catch (error) {
    console.error('登录失败:', error)
    errors.verificationCode = '验证码错误'
  } finally {
    isLoggingIn.value = false
  }
}

// 第三方登录
const socialLogin = async (platform) => {
  console.log('第三方登录:', platform)

  await new Promise(resolve => setTimeout(resolve, 1000))

  const userData = {
    id: 3,
    username: getPlatformName(platform),
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + platform,
    points: 30,
    isLoggedIn: true,
    platform: platform
  }

  login(userData)

  const redirect = router.currentRoute.value.query.redirect || '/'
  router.push(redirect)
}

// 获取平台名称
const getPlatformName = (platform) => {
  const names = {
    wechat: '微信用户',
    qq: 'QQ用户',
    weibo: '微博用户',
    github: 'GitHub用户'
  }
  return names[platform] || '第三方用户'
}

// 忘记密码
const handleForgotPassword = async () => {
  if (!resetAccount.value.trim()) {
    forgotPasswordErrors.account = '请输入邮箱或手机号'
    return
  }

  isResettingPassword.value = true

  try {
    await new Promise(resolve => setTimeout(resolve, 1500))

    alert('重置密码链接已发送到您的邮箱/手机，请查收')
    closeForgotPassword()

  } catch (error) {
    console.error('发送重置链接失败:', error)
    forgotPasswordErrors.account = '发送失败，请重试'
  } finally {
    isResettingPassword.value = false
  }
}

// 切换到注册
const switchToRegister = () => {
  // 这里可以导航到注册页面
  console.log('切换到注册页面')
  // router.push('/register')
  alert('注册页面开发中...')
}

// 返回首页
const goToHome = () => {
  router.push('/')
}

// 关闭忘记密码模态框
const closeForgotPassword = () => {
  showForgotPassword.value = false
  resetAccount.value = ''
  forgotPasswordErrors.account = ''
}

// 重置表单
const resetForm = () => {
  account.value = ''
  password.value = ''
  phone.value = ''
  verificationCode.value = ''
  showPassword.value = false
  Object.keys(errors).forEach(key => {
    errors[key] = ''
  })
}

// 监听ESC键
const handleKeydown = (e) => {
  if (e.key === 'Escape') {
    if (showForgotPassword.value) {
      closeForgotPassword()
    } else {
      goToHome()
    }
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})
</script>

<style scoped>
.login-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow-x: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

/* 背景装饰 */
.background-pattern {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image:
      radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 2px, transparent 2px),
      radial-gradient(circle at 75% 75%, rgba(255,255,255,0.1) 2px, transparent 2px);
  background-size: 60px 60px;
}

.background-blur {
  position: absolute;
  top: -50%;
  left: -50%;
  right: -50%;
  bottom: -50%;
  background: linear-gradient(45deg, rgba(255,255,255,0.1) 0%, transparent 100%);
  filter: blur(40px);
  transform: rotate(-15deg);
}

/* 返回首页按钮 */
.back-to-home {
  position: absolute;
  top: 24px;
  left: 24px;
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 10px 16px;
  border-radius: 12px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
  z-index: 10;
}

.back-to-home:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: translateX(-4px);
}

.back-to-home svg {
  stroke: white;
}

/* 主登录容器 */
.login-container {
  display: flex;
  min-height: 100vh;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
}

/* 左侧欢迎区域 */
.welcome-section {
  flex: 1;
  padding: 80px 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  color: white;
}

.welcome-content {
  max-width: 500px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
}

.logo-icon {
  font-size: 48px;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  padding: 12px;
}

.logo-text {
  font-size: 32px;
  font-weight: 800;
  color: white;
  margin: 0;
}

.welcome-text {
  margin-bottom: 60px;
}

.welcome-title {
  font-size: 48px;
  font-weight: 800;
  margin-bottom: 16px;
  line-height: 1.2;
}

.welcome-description {
  font-size: 18px;
  opacity: 0.9;
  line-height: 1.6;
}

/* 特色功能展示 */
.features-showcase {
  margin-bottom: 60px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.3s;
}

.feature-item:hover {
  background: rgba(255, 255, 255, 0.15);
  transform: translateX(8px);
}

.feature-icon {
  font-size: 32px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 12px;
  width: 56px;
  height: 56px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.feature-info h4 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 4px 0;
  color: white;
}

.feature-info p {
  font-size: 14px;
  opacity: 0.8;
  margin: 0;
}

/* 统计数据 */
.stats {
  display: flex;
  gap: 40px;
}

.stat-item {
  text-align: center;
}

.stat-number {
  font-size: 32px;
  font-weight: 800;
  margin-bottom: 4px;
  background: linear-gradient(135deg, #fff, #e0e0e0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  font-size: 14px;
  opacity: 0.8;
}

/* 右侧登录区域 */
.login-section {
  flex: 0 0 500px;
  background: white;
  padding: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.form-container {
  width: 100%;
  max-width: 400px;
}

.form-header {
  text-align: center;
  margin-bottom: 30px;
}

.form-title {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.form-subtitle {
  font-size: 14px;
  color: #6b7280;
}

/* 登录方式切换 */
.login-methods-tabs {
  margin-bottom: 30px;
}

.methods-tabs {
  display: flex;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 4px;
  position: relative;
  border: 1px solid #e5e7eb;
}

.method-tab {
  flex: 1;
  padding: 12px 16px;
  border: none;
  background: transparent;
  color: #6b7280;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  border-radius: 8px;
  z-index: 1;
}

.method-tab.active {
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

/* 登录表单 */
.login-form {
  margin-bottom: 30px;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.label-text {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.forgot-password {
  font-size: 12px;
  color: #667eea;
  text-decoration: none;
  cursor: pointer;
}

.forgot-password:hover {
  text-decoration: underline;
}

.input-wrapper {
  position: relative;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  font-size: 14px;
  color: #1f2937;
  background: white;
  transition: all 0.3s ease;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-input.error {
  border-color: #ef4444;
}

.form-input.error:focus {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
}

.error-message {
  font-size: 12px;
  color: #ef4444;
  margin-top: 4px;
  min-height: 18px;
}

.password-input {
  position: relative;
}

.password-toggle {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  background: transparent;
  border: none;
  color: #9ca3af;
  cursor: pointer;
  padding: 4px;
  transition: color 0.3s;
}

.password-toggle:hover {
  color: #6b7280;
}

.verification-input {
  display: flex;
  gap: 10px;
}

.verification-input .form-input {
  flex: 1;
}

.send-code-button {
  padding: 0 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
  white-space: nowrap;
}

.send-code-button:hover:not(:disabled) {
  opacity: 0.9;
  transform: translateY(-1px);
}

.send-code-button:disabled {
  background: #d1d5db;
  cursor: not-allowed;
  transform: none;
}

.remember-me {
  margin-bottom: 30px;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-input {
  width: 18px;
  height: 18px;
  border: 2px solid #d1d5db;
  border-radius: 4px;
  margin-right: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.checkbox-input:checked {
  background-color: #667eea;
  border-color: #667eea;
}

.checkbox-text {
  font-size: 14px;
  color: #6b7280;
}

.login-button {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.login-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

.button-loading {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.loading-spinner {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* 第三方登录 */
.social-login-section {
  text-align: center;
  padding: 30px 0;
}

.social-login-info {
  margin-bottom: 30px;
}

.social-info-text {
  font-size: 16px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 4px;
}

.social-info-subtext {
  font-size: 14px;
  color: #6b7280;
}

.social-buttons-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 30px;
}

.social-button {
  padding: 16px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.social-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.social-button.wechat:hover {
  border-color: #07C160;
  background: rgba(7, 193, 96, 0.05);
}

.social-button.qq:hover {
  border-color: #1D6FA3;
  background: rgba(29, 111, 163, 0.05);
}

.social-button.weibo:hover {
  border-color: #E6162D;
  background: rgba(230, 22, 45, 0.05);
}

.social-button.github:hover {
  border-color: #333;
  background: rgba(51, 51, 51, 0.05);
}

.social-icon {
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f9fafb;
  border-radius: 50%;
}

.social-name {
  font-size: 14px;
  font-weight: 500;
  color: #374151;
}

.social-login-note {
  font-size: 12px;
  color: #6b7280;
  line-height: 1.6;
}

.social-login-note .link {
  color: #667eea;
  text-decoration: none;
}

.social-login-note .link:hover {
  text-decoration: underline;
}

/* 注册链接 */
.register-section {
  text-align: center;
  margin: 30px 0;
  padding: 20px 0;
  border-top: 1px solid #e5e7eb;
  border-bottom: 1px solid #e5e7eb;
}

.register-text {
  font-size: 14px;
  color: #6b7280;
}

.register-link {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  margin-left: 4px;
}

.register-link:hover {
  text-decoration: underline;
}

/* 服务条款 */
.terms-section {
  text-align: center;
  margin-top: 30px;
}

.terms-text {
  font-size: 12px;
  color: #9ca3af;
  line-height: 1.6;
}

.terms-link {
  color: #667eea;
  text-decoration: none;
}

.terms-link:hover {
  text-decoration: underline;
}

/* 忘记密码模态框 */
.forgot-password-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10001;
  backdrop-filter: blur(5px);
}

.forgot-password-modal {
  position: relative;
  background: white;
  border-radius: 20px;
  max-width: 400px;
  width: 90%;
  padding: 40px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: modalSlideIn 0.3s ease-out;
}

.forgot-password-form {
  text-align: center;
}

.modal-title {
  font-size: 24px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.modal-subtitle {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 30px;
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.cancel-button {
  flex: 1;
  padding: 14px;
  border: 2px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  color: #6b7280;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cancel-button:hover {
  background: #f3f4f6;
}

.submit-button {
  flex: 1;
  padding: 14px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.submit-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* 底部信息 */
.login-footer {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 20px;
  background: rgba(0, 0, 0, 0.2);
  backdrop-filter: blur(10px);
  z-index: 2;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.footer-text {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  margin: 0;
}

.footer-links {
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.footer-link {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  text-decoration: none;
}

.footer-link:hover {
  color: white;
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 1024px) {
  .login-container {
    flex-direction: column;
    padding: 20px;
  }

  .welcome-section {
    padding: 40px 20px;
    text-align: center;
  }

  .welcome-content {
    max-width: 100%;
  }

  .features-showcase {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
  }

  .feature-item {
    flex-direction: column;
    text-align: center;
  }

  .stats {
    justify-content: center;
  }

  .login-section {
    flex: none;
    width: 100%;
    padding: 40px 20px;
  }

  .form-container {
    max-width: 400px;
    margin: 0 auto;
  }
}

@media (max-width: 768px) {
  .welcome-title {
    font-size: 32px;
  }

  .logo-text {
    font-size: 24px;
  }

  .feature-item {
    flex-direction: row;
    text-align: left;
  }

  .social-buttons-grid {
    grid-template-columns: 1fr;
  }

  .back-to-home span {
    display: none;
  }

  .back-to-home {
    padding: 8px;
  }
}

@media (max-width: 480px) {
  .welcome-section {
    padding: 20px;
  }

  .welcome-title {
    font-size: 24px;
  }

  .logo {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }

  .stats {
    flex-direction: column;
    gap: 20px;
  }

  .methods-tabs {
    flex-direction: column;
    gap: 4px;
  }

  .method-tab {
    width: 100%;
  }
}

/* 淡入淡出动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>