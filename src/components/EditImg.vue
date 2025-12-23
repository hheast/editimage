<template>
  <!-- 悬浮编辑工具组件 -->
  <transition name="fade">
    <div v-if="isVisible" class="edit-img-modal-overlay" @click.self="closeModal">
      <div class="edit-img-modal">
        <!-- 关闭按钮 -->
        <button class="close-button" @click="closeModal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <!-- 标题 -->
        <div class="modal-header">
          <h2 class="modal-title">AI图片编辑工具库</h2>
          <p class="modal-subtitle">选择您需要的编辑工具</p>
        </div>

        <!-- 选项卡 -->
        <div class="section-container">
          <div
              class="tab-container"
              ref="tabContainer"
          >
            <div
                v-for="(tab, index) in tabs"
                :key="index"
                class="tab-item"
                :class="{ 'active-tab': activeTab === index }"
                @click="switchTab(index)"
            >
              {{ tab }}
            </div>
            <span
                class="tab-slider"
                :style="sliderStyle"
            ></span>
          </div>

          <!-- 工具卡片网格 -->
          <ul class="tools-grid four-columns">
            <li
                v-for="(tool, index) in filteredTools"
                :key="index"
                class="tool-card-wrapper"
            >
              <a
                  :href="tool.link"
                  target="_self"
                  class="tool-card-link"
                  @mouseenter="hoverCard = index"
                  @mouseleave="hoverCard = null"
                  @click.prevent="selectTool(tool)"
              >
                <!-- 悬停边框效果 -->
                <div
                    class="hover-border"
                    :class="{ 'hover-border-visible': hoverCard === index }"
                ></div>

                <!-- 卡片内容 -->
                <div class="tool-card">
                  <!-- 图片区域 -->
                  <div class="card-image">
                    <img
                        :src="tool.image"
                        :alt="tool.title"
                        width="280"
                        height="180"
                        loading="lazy"
                        class="image"
                    />
                  </div>

                  <!-- 卡片内容区域 -->
                  <div class="card-content">
                    <h3 class="card-title">
                      <span class="title-text">{{ tool.title }}</span>
                    </h3>

                    <!-- 描述区域 -->
                    <div
                        class="card-description"
                        :class="{ 'description-hidden': hoverCard === index }"
                    >
                      <p class="description-text">{{ tool.description }}</p>
                    </div>

                    <!-- 悬停按钮区域 -->
                    <div
                        class="card-button-wrapper"
                        :class="{ 'button-visible': hoverCard === index }"
                    >
                      <button class="gradient-button">
                        <span class="button-text">立即使用</span>
                      </button>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          </ul>

          <!-- 移动端轮播 -->
          <div class="mobile-carousel">
            <div
                class="carousel-container"
                ref="carouselContainer"
                @scroll="handleCarouselScroll"
            >
              <div
                  v-for="(tool, index) in mobileTools"
                  :key="'mobile-' + index"
                  class="carousel-slide"
              >
                <a
                    :href="tool.link"
                    target="_self"
                    class="tool-card-link"
                    @click.prevent="selectTool(tool)"
                >
                  <div class="tool-card">
                    <div class="card-image">
                      <img
                          :src="tool.image"
                          :alt="tool.title"
                          width="380"
                          height="200"
                          loading="lazy"
                          class="image"
                      />
                    </div>

                    <div class="card-content">
                      <h3 class="card-title">
                        <span class="title-text">{{ tool.title }}</span>
                      </h3>

                      <div class="card-description">
                        <p class="description-text">{{ tool.description }}</p>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <!-- 轮播指示器 -->
            <div class="carousel-indicators">
              <button
                  v-for="(_, index) in mobileTools"
                  :key="'indicator-' + index"
                  class="indicator"
                  :class="{ 'active-indicator': currentSlide === index }"
                  :aria-label="`Go to slide ${index + 1}`"
                  @click="goToSlide(index)"
              ></button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'EditImg',
  props: {
    isVisible: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      activeTab: 0,
      hoverCard: null,
      currentSlide: 0,
      tabs: ['電商必備AI', '熱門AI工具', '圖片編輯工具'],
      toolsData: [
        {
          title: '批次白底圖',
          description: '可以批量將商品圖統一更換成白色背景，可一鍵適配電商平台所需尺寸，輕鬆製作專業白底圖。',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/batch-white-background.DW0y6MNX.png',
          link: '/tw/white-background',
          category: 0
        },
        {
          title: 'AI背景合成',
          description: '智慧辨識圖片主體，並根據風格模板或場景提示字自動生成背景，輕鬆打造精美產品圖！',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/ai-background-generator.D0mv7eK9.png',
          link: '/tw/ai-background-generator',
          category: 0
        },
        {
          title: '批次去背',
          description: '支援批次去背30張，統一更換背景和尺寸，快速生成透明底或指定背景圖。',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/batch-remove-background.C99NYvTj.png',
          link: '/tw/remove-background',
          category: 0
        },
        {
          title: 'AI圖片翻譯',
          description: '上傳商品圖即可智慧識別並翻譯圖中所有文字內容，可滿足全球電商市場需求。',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/ai-image-translator.dtsoakBO.png',
          link: '/tw/ai-image-translator',
          category: 0
        },
        {
          title: '批次AI去浮水印',
          description: '智能批次去除圖片中的浮水印，快速清理圖片，恢復純淨畫面。',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/batch-remove-image-watermark.CgRBzz76.png',
          link: '/tw/remove-image-watermark',
          category: 0
        },
        {
          title: 'AI擴圖',
          description: '透過智慧技術，自動擴展影像尺寸並填補空白區域，確保影像風格和細節完美一致。',
          image: 'https://cfcdn.apowersoft.info/astro/picwish/_astro/ai-image-extender.CAQ_BIQ_.png',
          link: '/tw/ai-image-extender',
          category: 0
        },
        {
          title: 'AI圖片修復',
          description: '智能修復圖片中的瑕疵、刮痕或破損，恢復圖片原始品質。',
          image: 'https://via.placeholder.com/280x180?text=AI圖片修復',
          link: '/tw/ai-image-restore',
          category: 1
        },
        {
          title: '智能裁剪',
          description: '自動識別圖片主體並進行智能裁剪，確保主體始終在最佳位置。',
          image: 'https://via.placeholder.com/280x180?text=智能裁剪',
          link: '/tw/smart-crop',
          category: 1
        },
        {
          title: '圖片濾鏡',
          description: '提供多種專業濾鏡，一鍵美化圖片，提升視覺效果。',
          image: 'https://via.placeholder.com/280x180?text=圖片濾鏡',
          link: '/tw/image-filters',
          category: 1
        },
        {
          title: '尺寸調整',
          description: '快速調整圖片尺寸，支持多種比例和分辨率設置。',
          image: 'https://via.placeholder.com/280x180?text=尺寸調整',
          link: '/tw/resize-image',
          category: 2
        },
        {
          title: '圖片壓縮',
          description: '智能壓縮圖片大小，保持畫質同時減少文件體積。',
          image: 'https://via.placeholder.com/280x180?text=圖片壓縮',
          link: '/tw/compress-image',
          category: 2
        },
        {
          title: '格式轉換',
          description: '支持多種圖片格式之間的互相轉換。',
          image: 'https://via.placeholder.com/280x180?text=格式轉換',
          link: '/tw/format-convert',
          category: 2
        }
      ]
    }
  },
  computed: {
    sliderStyle() {
      if (!this.$refs.tabContainer) return {}
      const tabWidth = this.$refs.tabContainer.clientWidth / this.tabs.length
      return {
        width: `${tabWidth}px`,
        transform: `translateX(${this.activeTab * tabWidth}px)`
      }
    },
    filteredTools() {
      return this.toolsData.filter(tool => tool.category === this.activeTab)
    },
    mobileTools() {
      return this.filteredTools
    }
  },
  methods: {
    switchTab(index) {
      this.activeTab = index
    },
    handleCarouselScroll() {
      if (!this.$refs.carouselContainer) return
      const scrollLeft = this.$refs.carouselContainer.scrollLeft
      const slideWidth = this.$refs.carouselContainer.clientWidth
      const newSlide = Math.round(scrollLeft / slideWidth)
      if (newSlide !== this.currentSlide) {
        this.currentSlide = newSlide
      }
    },
    goToSlide(index) {
      if (!this.$refs.carouselContainer) return
      const slideWidth = this.$refs.carouselContainer.clientWidth
      this.$refs.carouselContainer.scrollTo({
        left: index * slideWidth,
        behavior: 'smooth'
      })
      this.currentSlide = index
    },
    closeModal() {
      this.$emit('close')
    },
    selectTool(tool) {
      this.$emit('selectTool', tool)
    },
    handleKeydown(e) {
      if (e.key === 'Escape' && this.isVisible) {
        this.closeModal()
      }
    }
  },
  mounted() {
    document.addEventListener('keydown', this.handleKeydown)
    setTimeout(() => {
      if (this.$refs.tabContainer) {
        this.switchTab(this.activeTab)
      }
    }, 100)
  },
  beforeDestroy() {
    document.removeEventListener('keydown', this.handleKeydown)
  }
}
</script>

<style scoped>
/* 模态框遮罩 */
.edit-img-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.75);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 20px;
  backdrop-filter: blur(5px);
}

/* 模态框内容 */
.edit-img-modal {
  position: relative;
  background: white;
  border-radius: 20px;
  max-width: 1200px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-50px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* 关闭按钮 */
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

/* 模态框标题 */
.modal-header {
  text-align: center;
  padding: 40px 20px 20px;
}

.modal-title {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin-bottom: 8px;
}

.modal-subtitle {
  font-size: 16px;
  color: #6b7280;
}

/* 模态框内内容样式 */
.ai-tools-section {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  width: 100%;
  padding: 40px 20px;
  background: linear-gradient(135deg, #ffe9f8 0%, #9dbff4 100%);
  border-radius: 20px;
}

/* 调整容器内边距 */
.section-container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 10px;
}

/* 调整选项卡位置 */
.tab-container {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: fit-content;
  max-width: 100%;
  height: 36px;
  background: white;
  border: 1px solid #4343df;
  border-radius: 27.5px;
  font-size: 14px;
  line-height: 14px;
  margin: 0 auto 40px;
}

@media (min-width: 1024px) {
  .tab-container {
    height: 56px;
    background: transparent;
    font-size: 20px;
    line-height: 30px;
  }
}

.tab-item {
  position: relative;
  z-index: 1;
  padding: 0 16px;
  color: #2D2D33;
  text-align: center;
  cursor: pointer;
  transition: color 0.3s ease;
}

@media (min-width: 1024px) {
  .tab-item {
    padding: 0 60px;
  }
}

.tab-item:hover {
  color: theme('colors.theme', #545BF6);
}

.tab-item.active-tab {
  color: white;
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  border-radius: 32px;
  padding: 8px 16px;
}

.tab-slider {
  position: absolute;
  left: 4px;
  top: 4px;
  width: 33.33%;
  height: calc(100% - 8px);
  background: theme('colors.theme', #545BF6);
  border-radius: 27.5px;
  transition: all 0.3s ease;
}

@media (min-width: 1024px) {
  .tab-slider {
    left: 6px;
    top: 6px;
    height: calc(100% - 12px);
  }
}

/* 工具网格调整 */
.tools-grid {
  position: relative;
  display: none;
  gap: 20px;
  margin: 24px 0;
}

@media (min-width: 1024px) {
  .tools-grid {
    display: grid;
  }
}

/* 4列布局 */
.four-columns {
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

@media (min-width: 1200px) {
  .four-columns {
    grid-template-columns: repeat(4, 1fr);
    gap: 30px;
  }
}

@media (max-width: 1199px) and (min-width: 768px) {
  .four-columns {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
}

.tool-card-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  border-radius: 30px;
  width: 100%;
}

.tool-card-link {
  position: relative;
  display: block;
  width: 100%;
  height: 100%;
  border-radius: 30px;
  background: white;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

@media (min-width: 1024px) {
  .tool-card-link:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
  }
}

.hover-border {
  display: none;
  position: absolute;
  top: 2px;
  left: 2px;
  z-index: -1;
  width: calc(100% + 4px);
  height: calc(100% + 4px);
  margin: -1px;
  background: linear-gradient(to right, #5EA9F9, #545BF6);
  border-radius: 32px;
}

@media (min-width: 1024px) {
  .hover-border-visible {
    display: block;
  }
}

.tool-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  border-radius: 30px;
  overflow: hidden;
}

.card-image {
  height: 180px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f8f9fa;
}

.image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-top-left-radius: 30px;
  border-top-right-radius: 30px;
}

.card-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16px;
  padding-bottom: 20px;
  background: white;
  flex: 1;
  min-height: 120px;
}

.card-title {
  position: relative;
  display: flex;
  justify-content: center;
  margin-bottom: 12px;
  width: 100%;
  text-align: center;
  font-size: 16px;
  font-weight: 600 !important;
  color: #2D2D33;
  line-height: 1.4;
}

.title-text {
  display: inline-block;
  width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.card-description {
  position: relative;
  flex: 1;
  width: 100%;
}

@media (min-width: 1024px) {
  .description-hidden {
    display: none;
  }
}

.description-text {
  font-size: 14px;
  color: #666;
  text-align: left;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-button-wrapper {
  position: relative;
  flex: 1;
  width: 100%;
  display: none;
}

@media (min-width: 1024px) {
  .button-visible {
    display: block;
  }
}

.gradient-button {
  position: absolute;
  z-index: 1;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  margin: auto;
  width: 100%;
  height: 44px;
  text-align: center;
  color: theme('colors.theme', #545BF6);
  font-weight: 600 !important;
  border-radius: 12px;
  overflow: hidden;
  border: none;
  background: transparent;
  cursor: pointer;
  font-size: 14px;
}

.gradient-button:hover {
  color: white;
  box-shadow: 0 8px 16px rgba(85, 85, 255, 0.2);
  border: none;
}

.gradient-button:hover::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(to right, #5EA9F9, #545BF6);
  z-index: -1;
  border-radius: 12px;
}

.button-text {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
}

/* 移动端轮播调整 */
.mobile-carousel {
  position: relative;
  width: 100%;
  padding-top: 20px;
  padding-bottom: 60px;
  display: block;
}

@media (min-width: 1024px) {
  .mobile-carousel {
    display: none;
  }
}

.carousel-container {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding-bottom: 50px;
}

.carousel-container::-webkit-scrollbar {
  display: none;
}

.carousel-slide {
  flex-shrink: 0;
  scroll-snap-align: center;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 0 8px;
  width: 80%;
}

.carousel-indicators {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  margin-top: 10px;
}

.indicator {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #DFDFE0;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
  padding: 0;
}

.active-indicator {
  width: 24px;
  background: theme('colors.theme', #545BF6);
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
.edit-img-modal::-webkit-scrollbar {
  width: 8px;
}

.edit-img-modal::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 4px;
}

.edit-img-modal::-webkit-scrollbar-thumb {
  background: #888;
  border-radius: 4px;
}

.edit-img-modal::-webkit-scrollbar-thumb:hover {
  background: #555;
}

/* 响应式调整 */
@media (max-width: 768px) {
  .edit-img-modal {
    max-height: 95vh;
    border-radius: 16px;
  }

  .modal-header {
    padding: 30px 20px 15px;
  }

  .modal-title {
    font-size: 24px;
  }

  .modal-subtitle {
    font-size: 14px;
  }

  .close-button {
    top: 15px;
    right: 15px;
    width: 36px;
    height: 36px;
  }

  .tab-container {
    height: 32px;
    font-size: 12px;
  }

  .tab-item {
    padding: 0 12px;
  }

  .card-image {
    height: 150px;
  }

  .card-content {
    padding: 12px;
  }

  .card-title {
    font-size: 14px;
  }

  .description-text {
    font-size: 12px;
  }
}

@media (min-width: 1024px) {
  .tool-card-wrapper {
    min-height: 320px;
  }
}
</style>