<script setup>
import { ref, onMounted } from 'vue'
import { ElCard, ElStatistic } from 'element-plus'
import axios from 'axios'
// 模拟数据
const totalArticles = ref(48)
const totalViews = ref(2568)
const totalComments = ref(128)
const activeUsers = ref(36)

// 最新动态列表数据
const newsList = ref([])

// 获取后端数据
const fetchNewsData = async () => {

    // 实际项目中，这里应该调用真实的后端API
    // TODO: 更改请求地址为真实后端接口地址
      // TODO: 确认返回数据格式是否符合前端使用需求
    // TODO: 添加错误处理逻辑以应对请求失败情况
    const response = await axios.get('http://127.0.0.1:4523/m2/6714378-6424536-default/357763068')
    newsList.value = response.data.data
    totalArticles.value = response.data.Number
    
 
}
// 组件挂载时获取数据
onMounted(() => {
  fetchNewsData()
})
</script>

<template>
  <div class="homepage-container">
    <div class="homepage-header">
      <h1 class="homepage-title">欢迎来到我的博客</h1>
      <p class="homepage-subtitle">生活无非是见招拆招</p>
    </div>

    <!-- 文章总数 -->
    <ElCard class="stat-card">
      <template #header>
        <div class="card-header">
          <span>文章总数:</span>
        </div>
      </template>
      <ElStatistic 
        v-model:value="totalArticles" 
        :precision="0"
        label="总文章数" 
        class="stat-text"
      />
    </ElCard>

    <!-- 最新动态 -->
    <ElCard class="news-card">
      <template #header>
        <div class="card-header">
          <span>最新动态</span>
        </div>
      </template>
      <div class="news-list">
        <!-- 使用v-for循环渲染从后端获取的动态列表 -->
        <div 
          v-for="item in newsList" 
          :key="item.id" 
          class="news-item"
        >
          <span class="news-icon">•</span>
          <span class="news-text">{{ item.Title }}</span>
          <span class="news-time">{{ item.CreateTime }}</span>
        </div>
        
        <!-- 当没有数据时显示提示 -->
        <div v-if="newsList.length === 0" class="empty-news">
          暂无最新动态
        </div>
      </div>
    </ElCard>


 
  </div>


</template>

<style scoped>

.github-link {
  color: #409eff;
  text-decoration: none;
  transition: color 0.3s;
}

.github-link:hover {
  color: #66b1ff;
  text-decoration: underline;
}
.homepage-container {
  padding: 24px;
  min-height: 100%;
  background-color: #f5f5f5;
}

.homepage-header {
  text-align: center;
  margin-bottom: 32px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e8e8e8;
}

.homepage-title {
  font-size: 32px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.homepage-subtitle {
  font-size: 16px;
  color: #666;
  margin: 0;
}

.stat-card {
  display: flex;
  align-items: center;
  padding: 16px;
  transition: all 0.3s ease;
  background: linear-gradient(135deg, #ffffff 0%, #f5f7fa 100%);
  border-radius: 8px;
  margin-bottom: 24px;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.stat-text {
  flex: 1;
}

.news-card {
  margin-bottom: 24px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-weight: 600;
  color: #333;
}

.news-list {
  padding: 8px 0;
}

.news-item {
  display: flex;
  align-items: center;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.news-item:last-child {
  border-bottom: none;
}

.news-icon {
  color: #409eff;
  font-size: 16px;
  margin-right: 12px;
}

.news-text {
  flex: 1;
  color: #333;
}

.news-time {
  color: #999;
  font-size: 14px;
}

.empty-news {
  text-align: center;
  color: #999;
  padding: 20px 0;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .homepage-container {
    padding: 16px;
  }
  
  .homepage-title {
    font-size: 24px;
  }
}

/* 页脚样式 */
.homepage-footer {
  text-align: center;
  padding: 300px 0;
  border-top: 1px solid #e8e8e8;
  color: #999;
  font-size: 14px;
}
</style>
