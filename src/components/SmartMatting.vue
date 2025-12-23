<template>
  <div class="smart-matting-container">
    <!-- 顶部标题区域 -->
    <div class="header">
      <h1 class="title">智能抠图</h1>
      <p class="subtitle">一键去除主体背景</p>
    </div>

    <div class="main-content">
      <!-- 左侧抠图展示区域 -->
      <div class="left-preview">
        <div class="preview-box">
          <!-- 图片容器 - 支持点击上传和拖拽 -->
          <div
              class="image-container"
              @click="triggerImageUpload"
              @dragover.prevent="handleDragOver"
              @drop.prevent="handleDropOnImage"
              @dragleave="handleDragLeave"
              :class="{
              'drag-over': isDragOver,
              'has-image': currentImage,
              'uploading': isUploading
            }"
          >
            <!-- 透明背景棋盘格 -->
            <div class="checkerboard-bg">
              <!-- 抠图后的主体图片 -->
              <div v-if="currentImage" class="image-wrapper">
                <img
                    :src="currentImage.url"
                    :alt="currentImage.name || '抠图效果展示'"
                    class="matting-result"
                    @error="handleImageError"
                    @mouseenter="showImageControls = true"
                    @mouseleave="showImageControls = false"
                />

                <!-- 图片悬停时的下载按钮 -->
                <div
                    v-if="showImageControls && !isUploading"
                    class="image-controls"
                >
                  <button
                      class="download-btn-small"
                      @click.stop="downloadImage"
                      title="下载图片"
                  >
                    ⬇️
                  </button>
                  <div class="image-info">
                    {{ currentImage.name || '抠图结果' }}
                  </div>
                </div>
              </div>

              <!-- 上传状态提示 -->
              <div v-if="isUploading" class="uploading-overlay">
                <div class="spinner"></div>
                <p>正在处理图片...</p>
                <div class="upload-progress-inline">
                  <div class="progress-bar">
                    <div
                        class="progress-fill"
                        :style="{ width: uploadProgress + '%' }"
                    ></div>
                  </div>
                  <span class="progress-text">{{ uploadProgress }}%</span>
                </div>
              </div>

              <!-- 默认状态 -->
              <div v-else-if="!currentImage" class="default-prompt">
                <div class="upload-icon">📷</div>
                <p>点击上传图片</p>
                <p class="upload-hint">或拖拽图片到此处</p>
                <p class="upload-hint-small">支持 Ctrl+V 粘贴</p>
              </div>
            </div>

            <!-- 隐藏的文件输入框 -->
            <input
                type="file"
                ref="imageInput"
                accept=".png,.jpg,.jpeg,.webp"
                @change="handleImageSelect"
                class="image-file-input"
                style="display: none;"
            >
          </div>
          <p v-if="currentImage" class="image-caption">{{ currentImage.description || '已抠除背景' }}</p>
        </div>

        <!-- 操作按钮组 -->
        <div v-if="currentImage" class="action-buttons">
          <button class="action-btn download-btn" @click="downloadImage">
            <span>⬇️</span> 下载图片
          </button>
          <button class="action-btn share-btn" @click="shareImage">
            <span>🔗</span> 分享链接
          </button>
          <button class="action-btn edit-btn" @click="openEditTools">
            <span>🎨</span> 更多编辑
          </button>
        </div>
      </div>

      <!-- 右侧操作区域 -->
      <div class="right-operation">
        <!-- 上传按钮 -->
        <div class="upload-section">
          <button class="upload-btn" @click="triggerFileInput">
            <span class="plus-icon">+</span>
            添加图片
            <span class="points-tag">(1点/张)</span>
          </button>

          <!-- 上传说明 -->
          <div class="upload-instructions">
            <p>支持多张图片同时上传，也可以直接拖拽或粘贴图片到此页面(ctrl+v)</p>
            <p>图片支持png、jpg、jpeg格式，最多支持上传30张图片</p>
          </div>

          <!-- 错误提示 -->
          <div v-if="errorMessage" class="error-message">
            ❌ {{ errorMessage }}
          </div>
        </div>

        <!-- 样例图区域 -->
        <div class="sample-section">
          <p class="sample-hint">点击样例图试试</p>
          <div class="sample-images">
            <div
                v-for="(sample, index) in sampleImages"
                :key="index"
                class="sample-image-item"
                @click="trySample(sample)"
            >
              <img
                  :src="sample.url"
                  :alt="sample.name"
                  @error="handleSampleImageError(index)"
              />
              <div class="sample-name">{{ sample.name }}</div>
            </div>
          </div>
        </div>

        <!-- 底部链接 -->
        <div class="footer-links">
          <a href="#" class="link-item" @click.prevent="showTutorial">
            <span>📖</span> 使用教程
          </a>
          <a href="#" class="link-item" @click.prevent="showHistory">
            <span>📊</span> 历史记录
          </a>
          <a href="#" class="link-item" @click.prevent="openEditTools">
            <span>🎨</span> 更多工具
          </a>
        </div>
      </div>
    </div>

    <!-- 教程模态框 -->
    <div v-if="showTutorialModal" class="modal-overlay" @click="closeTutorial">
      <div class="modal-content" @click.stop>
        <h3>使用教程</h3>
        <ol>
          <li>点击图片区域或"添加图片"按钮上传图片</li>
          <li>拖拽图片到图片区域或按Ctrl+V粘贴</li>
          <li>等待系统自动处理抠图</li>
          <li>点击下载按钮保存抠图结果</li>
        </ol>
        <button class="close-btn" @click="closeTutorial">知道了</button>
      </div>
    </div>

    <!-- 图片编辑工具库 -->
    <EditImg
        :isVisible="showEditTools"
        @close="closeEditTools"
        @selectTool="handleToolSelect"
    />
  </div>
</template>

<script>
export default {
  name: 'SmartMatting',
  components: {
    EditImg: () => import('./EditImg.vue')
  },
  data() {
    return {
      // 当前处理的图片
      currentImage: null,
      // 是否正在上传
      isUploading: false,
      // 上传进度
      uploadProgress: 0,
      // 错误信息
      errorMessage: '',
      // 是否显示拖拽效果
      isDragOver: false,
      // 是否显示图片控制按钮
      showImageControls: false,
      // 是否显示编辑工具
      showEditTools: false,
      // 是否显示教程
      showTutorialModal: false,
      // 样例图片数据
      sampleImages: [
        {
          id: 1,
          name: '椅子',
          url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNlZWVlZWUiIHJ4PSI4Ii8+CiAgPHBhdGggZD0iTTI1IDc1SDc1VjYwSDUwTDUwIDM1SDEyLjUiIHN0cm9rZT0iIzMzMyIgc3Ryb2tlLXdpZHRoPSIyIi8+CiAgPHJlY3QgeD0iMjUiIHk9IjYwIiB3aWR0aD0iNTAiIGhlaWdodD0iMTAiIGZpbGw9IiMxYTczZTgiLz4KPC9zdmc+',
          description: '椅子主体为米白色，搭配两个深蓝色抱枕'
        },
        {
          id: 2,
          name: '商品',
          url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNlZWVlZWUiIHJ4PSI4Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI0MCIgcj0iMjAiIGZpbGw9IiNmZmYwMDAiLz4KICA8cmVjdCB4PSIzMCIgeT0iNjUiIHdpZHRoPSI0MCIgaGVpZ2h0PSIxNSIgZmlsbD0iIzMzMyIvPgo8L3N2Zz4=',
          description: '产品展示图，已去除背景'
        },
        {
          id: 3,
          name: '人像',
          url: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNlZWVlZWUiIHJ4PSI4Ii8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSIzNSIgcj0iMTUiIGZpbGw9IiMzMzMiLz4KICA8cGF0aCBkPSJNMzAgNzBINzBINjVINTBaIiBmaWxsPSIjMzMzIi8+Cjwvc3ZnPg==',
          description: '人像抠图，背景透明'
        }
      ],
      // 后端API地址
      apiUrl: 'https://your-backend-api.com/matting'
    }
  },
  methods: {
    // 触发图片框的文件选择
    triggerImageUpload() {
      if (!this.currentImage && !this.isUploading) {
        this.$refs.imageInput.click();
      }
    },

    // 处理图片框的文件选择
    async handleImageSelect(event) {
      const file = event.target.files[0];
      if (!file) return;

      await this.processSingleImage(file);
      event.target.value = '';
    },

    // 触发右侧按钮的文件选择
    triggerFileInput() {
      this.$refs.imageInput.click();
    },

    // 处理拖拽到图片框
    handleDragOver() {
      if (!this.isUploading) {
        this.isDragOver = true;
      }
    },

    handleDragLeave() {
      this.isDragOver = false;
    },

    async handleDropOnImage(event) {
      this.isDragOver = false;
      if (this.isUploading) return;

      const files = event.dataTransfer.files;
      if (!files.length) return;

      await this.processFiles(files);
    },

    // 处理文件
    async processFiles(files) {
      this.errorMessage = '';

      // 验证文件数量和类型
      if (files.length > 30) {
        this.errorMessage = '一次最多只能上传30张图片';
        return;
      }

      const validFiles = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const isValid = this.validateImageFile(file);
        if (!isValid) continue;
        validFiles.push(file);
      }

      if (!validFiles.length) {
        this.errorMessage = '没有有效的图片文件';
        return;
      }

      // 处理第一张图片
      await this.processSingleImage(validFiles[0]);
    },

    // 验证图片文件
    validateImageFile(file) {
      const validTypes = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];
      if (!validTypes.includes(file.type)) {
        this.errorMessage = `${file.name}: 不支持的文件格式`;
        return false;
      }

      if (file.size > 10 * 1024 * 1024) { // 10MB
        this.errorMessage = `${file.name}: 文件大小不能超过10MB`;
        return false;
      }

      return true;
    },

    // 处理单张图片
    async processSingleImage(file) {
      this.isUploading = true;
      this.uploadProgress = 0;
      this.errorMessage = '';

      try {
        // 第一步：上传图片到后端
        this.uploadProgress = 30;
        const formData = new FormData();
        formData.append('image', file);

        formData.append('options', JSON.stringify({
          removeBackground: true,
          enhance: true,
          format: 'png'
        }));

        // 模拟上传进度
        const progressInterval = setInterval(() => {
          if (this.uploadProgress < 80) {
            this.uploadProgress += 10;
          }
        }, 200);

        // 调用后端API
        const response = await fetch(this.apiUrl, {
          method: 'POST',
          body: formData
        });

        clearInterval(progressInterval);

        if (!response.ok) {
          throw new Error(`服务器错误: ${response.status}`);
        }

        // 获取处理后的图片
        this.uploadProgress = 90;
        const result = await response.json();

        if (result.success && result.data && result.data.image) {
          const processedImageUrl = result.data.image;

          this.currentImage = {
            url: processedImageUrl,
            name: file.name,
            description: `${file.name.split('.')[0]} 已成功抠除背景`,
            originalFile: file
          };

          this.uploadProgress = 100;
          setTimeout(() => {
            this.isUploading = false;
            this.uploadProgress = 0;
          }, 500);

        } else {
          throw new Error(result.message || '图片处理失败');
        }

      } catch (error) {
        console.error('处理图片失败:', error);
        this.errorMessage = error.message || '处理图片失败，请重试';
        this.isUploading = false;
        this.uploadProgress = 0;

        // 作为备选，使用本地预览
        this.showLocalPreview(file);
      }
    },

    // 本地预览
    showLocalPreview(file) {
      const url = URL.createObjectURL(file);
      this.currentImage = {
        url,
        name: file.name,
        description: `${file.name.split('.')[0]} (本地预览)`,
        originalFile: file
      };
      this.isUploading = false;
      this.uploadProgress = 0;
    },

    // 处理粘贴事件
    handlePaste(event) {
      if ((event.ctrlKey || event.metaKey) && event.key === 'v') {
        const items = event.clipboardData.items;
        for (let i = 0; i < items.length; i++) {
          if (items[i].type.indexOf('image') !== -1) {
            const file = items[i].getAsFile();
            if (file) {
              event.preventDefault();
              this.processSingleImage(file);
              break;
            }
          }
        }
      }
    },

    // 尝试样例图片
    async trySample(sample) {
      try {
        const response = await fetch(sample.url);
        const blob = await response.blob();
        const file = new File([blob], `${sample.name}.png`, { type: 'image/png' });

        await this.processSingleImage(file);
      } catch (error) {
        console.error('加载样例图片失败:', error);
        this.errorMessage = '加载样例图片失败';
      }
    },

    // 下载图片
    downloadImage() {
      if (!this.currentImage) return;

      const link = document.createElement('a');
      link.href = this.currentImage.url;
      link.download = `matting-result-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },

    // 分享图片
    shareImage() {
      if (!this.currentImage) return;

      if (navigator.share) {
        navigator.share({
          title: '智能抠图结果',
          text: '看看我刚刚的抠图效果',
          url: this.currentImage.url
        });
      } else {
        navigator.clipboard.writeText(this.currentImage.url)
            .then(() => {
              alert('链接已复制到剪贴板');
            })
            .catch(() => {
              const textArea = document.createElement('textarea');
              textArea.value = this.currentImage.url;
              document.body.appendChild(textArea);
              textArea.select();
              document.execCommand('copy');
              document.body.removeChild(textArea);
              alert('链接已复制到剪贴板');
            });
      }
    },

    // 打开编辑工具
    openEditTools() {
      this.showEditTools = true;
    },

    // 关闭编辑工具
    closeEditTools() {
      this.showEditTools = false;
    },

    // 处理工具选择
    handleToolSelect(tool) {
      console.log('选择的工具:', tool);
      this.closeEditTools();

      // 这里可以根据选择的工具执行相应的操作
      if (tool.link) {
        // 如果是外部链接，可以导航或打开新页面
        window.open(tool.link, '_self');
      } else {
        // 如果是内部功能，可以在这里处理
        alert(`正在打开: ${tool.title}`);
      }
    },

    // 显示教程
    showTutorial() {
      this.showTutorialModal = true;
    },

    // 关闭教程
    closeTutorial() {
      this.showTutorialModal = false;
    },

    // 显示历史记录
    showHistory() {
      alert('历史记录功能开发中...');
    },

    // 处理图片加载错误
    handleImageError() {
      this.errorMessage = '图片加载失败，请检查图片链接';
      this.currentImage = null;
    },

    // 处理样例图片错误
    handleSampleImageError(index) {
      console.warn(`样例图片 ${index + 1} 加载失败`);
      this.sampleImages[index].url = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgdmlld0JveD0iMCAwIDEwMCAxMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CiAgPHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9IiNlZWVlZWUiIHJ4PSI4Ii8+CiAgPHJlY3QgeD0iMjAiIHk9IjQwIiB3aWR0aD0iNjAiIGhlaWdodD0iMjAiIGZpbGw9IiNjY2MiIHJ4PSI0Ii8+CiAgPHJlY3QgeD0iMzUiIHk9IjI1IiB3aWR0aD0iMzAiIGhlaWdodD0iNDAiIGZpbGw9IiM5OTkiIHJ4PSIyIi8+CiAgPGNpcmNsZSBjeD0iNTAiIGN5PSI2NSIgcj0iMTUiIGZpbGw9IiM2NjYiLz4KPC9zdmc+';
    }
  },

  mounted() {
    document.addEventListener('paste', this.handlePaste.bind(this));

    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key === 'v') {
        // 这里不需要做额外处理，handlePaste会处理
      }
    });
  },

  beforeDestroy() {
    document.removeEventListener('paste', this.handlePaste);
  }
}
</script>

<style scoped>
.smart-matting-container {
  min-height: 100vh;
  background-color: #f5f5f7;
  padding: 40px 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.header {
  text-align: center;
  margin-bottom: 60px;
}

.title {
  font-size: 32px;
  font-weight: 800;
  color: #000;
  margin-bottom: 8px;
}

.subtitle {
  font-size: 16px;
  color: #666;
}

.main-content {
  display: flex;
  max-width: 1200px;
  margin: 0 auto;
  gap: 40px;
}

/* 左侧预览区域 */
.left-preview {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.preview-box {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.image-container {
  position: relative;
  cursor: pointer;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;
}

.image-container:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.image-container.has-image {
  cursor: default;
}

.image-container.has-image:hover .matting-result {
  transform: scale(1.02);
}

.image-container.drag-over {
  border: 3px dashed #1a73e8;
  background: rgba(26, 115, 232, 0.1);
}

.image-container.uploading {
  cursor: not-allowed;
}

.checkerboard-bg {
  width: 100%;
  height: 400px;
  background-image:
      linear-gradient(45deg, #e0e0e0 25%, transparent 25%),
      linear-gradient(-45deg, #e0e0e0 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, #e0e0e0 75%),
      linear-gradient(-45deg, transparent 75%, #e0e0e0 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
}

.image-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.matting-result {
  max-width: 90%;
  max-height: 90%;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.image-controls {
  position: absolute;
  top: 15px;
  left: 15px;
  right: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  opacity: 0;
  animation: fadeIn 0.3s ease forwards;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
}

.download-btn-small {
  background: rgba(255, 255, 255, 0.9);
  border: 2px solid #1a73e8;
  color: #1a73e8;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.download-btn-small:hover {
  background: #1a73e8;
  color: white;
  transform: scale(1.1);
}

.image-info {
  background: rgba(0, 0, 0, 0.7);
  color: white;
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 14px;
  max-width: 70%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.image-caption {
  text-align: center;
  color: #666;
  margin-top: 15px;
  font-size: 14px;
}

/* 操作按钮组 */
.action-buttons {
  display: flex;
  gap: 10px;
  margin-top: 20px;
}

.action-btn {
  flex: 1;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s;
}

.download-btn {
  background: #1a73e8;
  color: white;
}

.download-btn:hover {
  background: #0d62d9;
  transform: translateY(-2px);
}

.share-btn {
  background: #34a853;
  color: white;
}

.share-btn:hover {
  background: #2e8b47;
  transform: translateY(-2px);
}

.edit-btn {
  background: #9333ea;
  color: white;
}

.edit-btn:hover {
  background: #7c3aed;
  transform: translateY(-2px);
}

/* 右侧操作区域 */
.right-operation {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.upload-section {
  text-align: center;
}

.upload-btn {
  background: #1a73e8;
  color: white;
  border: none;
  padding: 18px 40px;
  border-radius: 10px;
  font-size: 18px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  justify-content: center;
}

.upload-btn:hover {
  background: #0d62d9;
  transform: translateY(-2px);
}

.plus-icon {
  font-size: 24px;
}

.points-tag {
  font-size: 14px;
  opacity: 0.9;
}

.upload-instructions {
  margin-top: 20px;
  color: #666;
  font-size: 14px;
  line-height: 1.6;
}

.uploading-overlay,
.default-prompt {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.95);
  color: #666;
}

.default-prompt {
  background: rgba(255, 255, 255, 0.85);
}

.upload-hint {
  font-size: 14px;
  margin-top: 5px;
  color: #888;
}

.upload-hint-small {
  font-size: 12px;
  margin-top: 2px;
  color: #aaa;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #e0e0e0;
  border-top-color: #1a73e8;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 15px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.upload-progress-inline {
  margin-top: 15px;
  width: 80%;
  display: flex;
  align-items: center;
  gap: 10px;
}

.upload-progress-inline .progress-bar {
  flex: 1;
  height: 6px;
  background: #e0e0e0;
  border-radius: 3px;
  overflow: hidden;
}

.upload-progress-inline .progress-fill {
  height: 100%;
  background: #1a73e8;
  border-radius: 3px;
  transition: width 0.3s;
}

.upload-progress-inline .progress-text {
  font-size: 12px;
  color: #666;
  min-width: 35px;
}

.upload-icon {
  font-size: 48px;
  margin-bottom: 10px;
}

.error-message {
  margin-top: 10px;
  padding: 10px;
  background: #fce8e6;
  color: #d93025;
  border-radius: 4px;
  font-size: 14px;
}

.sample-section {
  text-align: center;
}

.sample-hint {
  color: #666;
  margin-bottom: 20px;
  font-size: 14px;
}

.sample-images {
  display: flex;
  justify-content: center;
  gap: 15px;
}

.sample-image-item {
  width: 80px;
  cursor: pointer;
  transition: all 0.3s;
}

.sample-image-item:hover {
  transform: translateY(-2px);
}

.sample-image-item img {
  width: 100%;
  height: 80px;
  border-radius: 8px;
  object-fit: cover;
  border: 2px solid #e0e0e0;
  transition: border-color 0.3s;
}

.sample-image-item:hover img {
  border-color: #1a73e8;
}

.sample-name {
  margin-top: 5px;
  font-size: 12px;
  color: #666;
}

.footer-links {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: auto;
  padding-top: 20px;
  border-top: 1px solid #e0e0e0;
}

.link-item {
  color: #666;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.3s;
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
}

.link-item:hover {
  color: #1a73e8;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 30px;
  border-radius: 12px;
  max-width: 400px;
  width: 90%;
  text-align: center;
}

.modal-content h3 {
  margin-bottom: 20px;
  color: #333;
}

.modal-content ol {
  text-align: left;
  margin: 20px 0;
  padding-left: 20px;
  color: #666;
  line-height: 1.8;
}

.close-btn {
  padding: 10px 30px;
  background: #1a73e8;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
}

.close-btn:hover {
  background: #0d62d9;
}

@media (max-width: 992px) {
  .main-content {
    flex-direction: column;
    gap: 30px;
  }

  .checkerboard-bg {
    height: 300px;
  }

  .action-buttons {
    flex-direction: column;
  }

  .image-controls {
    top: 10px;
    left: 10px;
    right: 10px;
  }

  .download-btn-small {
    width: 35px;
    height: 35px;
    font-size: 16px;
  }

  .image-info {
    font-size: 12px;
    padding: 4px 10px;
  }
}

@media (max-width: 768px) {
  .checkerboard-bg {
    height: 250px;
  }

  .footer-links {
    flex-direction: column;
    gap: 10px;
    align-items: center;
  }
}
</style>