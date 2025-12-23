<template>
  <!-- 登录模态框 -->
  <transition name="fade">
    <div v-if="isVisible" class="login-modal-overlay" @click.self="closeModal">
      <div class="login-modal">
        <!-- 关闭按钮 -->
        <button class="close-button" @click="closeModal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- 登录表单 -->
        <div class="login-form">
          <!-- 登录标题 -->
          <div class="login-header">
            <h2 class="login-title">欢迎回来</h2>
            <p class="login-subtitle">登录您的账户以继续使用</p>
          </div>

          <!-- 登录方式切换 -->
          <div class="login-methods">
            <div
                class="method-tabs"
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
            </div>
          </div>

          <!-- 密码登录表单 -->
          <form
              v-if="activeMethod === 0"
              @submit.prevent="handlePasswordLogin"
              class="form-container"
          >
            <!-- 邮箱/手机号输入 -->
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

            <!-- 密码输入 -->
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

            <!-- 记住我 -->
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

            <!-- 登录按钮 -->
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
              <span v-else>登录</span>
            </button>
          </form>

          <!-- 验证码登录表单 -->
          <form
              v-else
              @submit.prevent="handleVerificationLogin"
              class="form-container"
          >
            <!-- 手机号输入 -->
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

            <!-- 验证码输入 -->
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
                    <span v-else>发送验证码</span>
                  </button>
                </div>
                <div v-if="errors.verificationCode" class="error-message">
                  {{ errors.verificationCode }}
                </div>
              </div>
            </div>

            <!-- 登录按钮 -->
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
              <span v-else>登录</span>
            </button>
          </form>

          <!-- 第三方登录 -->
          <div class="social-login">
            <div class="divider">
              <span class="divider-text">或使用以下方式登录</span>
            </div>

            <div class="social-buttons">
              <button
                  class="social-button wechat"
                  @click="socialLogin('wechat')"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M9.2 16.4C8.6 15.8 7.7 15.8 7.1 16.4L4.9 18.6C4.3 19.2 4.3 20.1 4.9 20.7C5.5 21.3 6.4 21.3 7 20.7L9.2 18.5C9.8 17.9 9.8 17 9.2 16.4Z" fill="#07C160"/>
                  <path d="M14.8 7.6C15.4 8.2 16.3 8.2 16.9 7.6L19.1 5.4C19.7 4.8 19.7 3.9 19.1 3.3C18.5 2.7 17.6 2.7 17 3.3L14.8 5.5C14.2 6.1 14.2 7 14.8 7.6Z" fill="#07C160"/>
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 14.388 2.84767 16.5794 4.27741 18.2774C4.37498 18.3891 4.39135 18.5511 4.31939 18.6811C4.24744 18.8112 4.1017 18.8827 3.95491 18.8596C2.39597 18.6028 0.976046 17.8562 0 16.8C0 16.8 0.9 16 2 15C3.1 14 4 13 4 12C4 10.9 3.1 10 2 10C2.9 9 4 8 4 7C4 6 3 5 2 5C2 5 4 7 6 7C8 7 9 6 10 5C10 5 12 7 14 7C16 7 17 6 18 5C19 4 20 3 20 3C20 3 19 4 18 5C17 6 16 7 16 8C16 9 15 10 14 11C13 12 12 13 12 14C12 15 13 16 14 17C15 18 16 19 16 20C16 21 15 22 14 22H12Z" fill="#07C160"/>
                </svg>
                <span>微信登录</span>
              </button>

              <button
                  class="social-button qq"
                  @click="socialLogin('qq')"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2Z" fill="#1D6FA3"/>
                  <path d="M12 5C8.13401 5 5 8.13401 5 12C5 15.866 8.13401 19 12 19C15.866 19 19 15.866 19 12C19 8.13401 15.866 5 12 5Z" fill="white"/>
                  <path d="M12 7C9.23858 7 7 9.23858 7 12C7 14.7614 9.23858 17 12 17C14.7614 17 17 14.7614 17 12C17 9.23858 14.7614 7 12 7Z" fill="#1D6FA3"/>
                </svg>
                <span>QQ登录</span>
              </button>
            </div>
          </div>

          <!-- 注册链接 -->
          <div class="register-link">
            <span>还没有账户？</span>
            <a
                href="#"
                class="register-text"
                @click.prevent="switchToRegister"
            >
              立即注册
            </a>
          </div>
        </div>
      </div>
    </div>
  </transition>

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
</template>

<script>
import { ref, reactive, computed, watch } from 'vue'

export default {
  name: 'LoginModal',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    }
  },
  emits: ['close', 'login-success', 'switch-to-register'],
  setup(props, { emit }) {
    // 登录方式
    const activeMethod = ref(0) // 0: 密码登录, 1: 验证码登录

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

        // 验证账号
        if (!fields.account.trim()) {
          errors.account = validationRules.account.message
          isValid = false
        }

        // 验证密码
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

        // 验证手机号
        if (!fields.phone) {
          errors.phone = validationRules.phone.message
          isValid = false
        } else if (!validationRules.phone.pattern.test(fields.phone)) {
          errors.phone = validationRules.phone.message
          isValid = false
        }

        // 验证验证码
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
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1000))

        // 开始倒计时
        countdown.value = 60
        const timer = setInterval(() => {
          countdown.value--
          if (countdown.value <= 0) {
            clearInterval(timer)
          }
        }, 1000)

        // 成功提示
        console.log('验证码已发送到:', phone.value)

      } catch (error) {
        console.error('发送验证码失败:', error)
        errors.phone = '发送验证码失败，请重试'
      } finally {
        isSendingCode.value = false
      }
    }

// 在handlePasswordLogin方法中
    const handlePasswordLogin = async () => {
      if (!validateForm('password')) return

      isLoggingIn.value = true

      try {
        // 使用auth.login方法
        const result = await login({
          username: account.value,
          password: password.value
        })

        if (result.success) {
          // 触发登录成功事件
          emit('login-success', result.user)
          emit('close')
        } else {
          errors.account = result.message
        }

      } catch (error) {
        errors.account = '登录失败，请重试'
      } finally {
        isLoggingIn.value = false
      }
    }

    // 验证码登录
    const handleVerificationLogin = async () => {
      if (!validateForm('verification')) return

      isLoggingIn.value = true

      try {
        // 模拟API调用
        await new Promise(resolve => setTimeout(resolve, 1500))

        // 模拟成功响应
        const userData = {
          id: 2,
          username: '用户_' + phone.value.slice(-4),
          phone: phone.value,
          avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + phone.value,
          points: 50,
          isLoggedIn: true
        }

        // 保存用户信息
        localStorage.setItem('user', JSON.stringify(userData))

        // 触发登录成功事件
        emit('login-success', userData)

        // 关闭模态框
        emit('close')

        // 清空表单
        resetForm()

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

      // 这里可以集成实际的第三方登录SDK
      // 例如：微信登录、QQ登录等

      // 模拟登录
      await new Promise(resolve => setTimeout(resolve, 1000))

      const userData = {
        id: 3,
        username: platform === 'wechat' ? '微信用户' : 'QQ用户',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + platform,
        points: 30,
        isLoggedIn: true,
        platform: platform
      }

      localStorage.setItem('user', JSON.stringify(userData))
      emit('login-success', userData)
      emit('close')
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

        // 模拟成功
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
      emit('switch-to-register')
      emit('close')
    }

    // 关闭模态框
    const closeModal = () => {
      resetForm()
      emit('close')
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
      if (e.key === 'Escape' && props.isVisible) {
        closeModal()
      }
    }

    // 添加键盘事件监听
    watch(() => props.isVisible, (newVal) => {
      if (newVal) {
        document.addEventListener('keydown', handleKeydown)
      } else {
        document.removeEventListener('keydown', handleKeydown)
      }
    })

    return {
      activeMethod,
      account,
      password,
      phone,
      verificationCode,
      rememberMe,
      showPassword,
      showForgotPassword,
      resetAccount,
      isLoggingIn,
      isSendingCode,
      countdown,
      isResettingPassword,
      errors,
      forgotPasswordErrors,
      clearError,
      sendVerificationCode,
      handlePasswordLogin,
      handleVerificationLogin,
      socialLogin,
      handleForgotPassword,
      switchToRegister,
      closeModal,
      closeForgotPassword
    }
  }
}
</script>

<style scoped>
/* 登录模态框样式 */
.login-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
  backdrop-filter: blur(5px);
  animation: overlayFadeIn 0.3s ease;
}

@keyframes overlayFadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.login-modal {
  position: relative;
  background: white;
  border-radius: 20px;
  max-width: 400px;
  width: 90%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-30px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

.close-button {
  position: absolute;
  top: 20px;
  right: 20px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 100;
  transition: all 0.2s ease;
}

.close-button:hover {
  background: #f3f4f6;
  transform: rotate(90deg);
}

.close-button svg {
  color: #4b5563;
}

/* 登录表单样式 */
.login-form {
  padding: 40px;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.login-subtitle {
  font-size: 14px;
  color: #6b7280;
}

/* 登录方式切换 */
.login-methods {
  margin-bottom: 30px;
}

.method-tabs {
  display: flex;
  background: #f3f4f6;
  border-radius: 12px;
  padding: 4px;
  position: relative;
}

.method-tab {
  flex: 1;
  padding: 12px 20px;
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
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
}

/* 表单样式 */
.form-container {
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
  color: #1a73e8;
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
  border-color: #1a73e8;
  box-shadow: 0 0 0 3px rgba(26, 115, 232, 0.1);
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

/* 密码输入框 */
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

/* 验证码输入框 */
.verification-input {
  display: flex;
  gap: 10px;
}

.verification-input .form-input {
  flex: 1;
}

.send-code-button {
  padding: 0 16px;
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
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

/* 记住我 */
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
  background-color: #1a73e8;
  border-color: #1a73e8;
}

.checkbox-text {
  font-size: 14px;
  color: #6b7280;
}

/* 登录按钮 */
.login-button {
  width: 100%;
  padding: 16px;
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.login-button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(26, 115, 232, 0.3);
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
.social-login {
  margin-bottom: 30px;
}

.divider {
  position: relative;
  text-align: center;
  margin: 30px 0;
}

.divider::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  right: 0;
  height: 1px;
  background: #e5e7eb;
}

.divider-text {
  position: relative;
  display: inline-block;
  padding: 0 16px;
  background: white;
  font-size: 12px;
  color: #6b7280;
}

.social-buttons {
  display: flex;
  gap: 12px;
}

.social-button {
  flex: 1;
  padding: 12px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.social-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.social-button.wechat:hover {
  border-color: #07C160;
  background: rgba(7, 193, 96, 0.05);
}

.social-button.qq:hover {
  border-color: #1D6FA3;
  background: rgba(29, 111, 163, 0.05);
}

.social-button span {
  font-size: 14px;
  font-weight: 500;
}

/* 注册链接 */
.register-link {
  text-align: center;
  font-size: 14px;
  color: #6b7280;
}

.register-text {
  color: #1a73e8;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
  margin-left: 4px;
}

.register-text:hover {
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
  background: linear-gradient(135deg, #1a73e8 0%, #9333ea 100%);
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
  box-shadow: 0 10px 25px rgba(26, 115, 232, 0.3);
}

.submit-button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
  transform: none;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .login-form {
    padding: 30px 20px;
  }

  .login-title {
    font-size: 24px;
  }

  .social-buttons {
    flex-direction: column;
  }

  .forgot-password-modal {
    padding: 30px 20px;
  }

  .form-actions {
    flex-direction: column;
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

/* 滚动条样式 */
.login-modal::-webkit-scrollbar {
  width: 8px;
}

.login-modal::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.login-modal::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.login-modal::-webkit-scrollbar-thumb:hover {
  background: #555;
}
</style>