<script setup>
import { ref } from 'vue'
import {
  Document,
  Menu as IconMenu,
  Avatar,
  Setting
} from '@element-plus/icons-vue'

const item = {
  date: '2016-05-02',
  name: 'Tom',
  address: 'No. 189, Grove St, Los Angeles',
}
const tableData = ref(Array.from({ length: 20 }).fill(item))
const isCollapse = ref(true)
const handleOpen = (key, keyPath) => {
  console.log(key, keyPath)
}
const handleClose = (key, keyPath) => {
  console.log(key, keyPath)
}

const activeIndex = ref('1')
const activeIndex2 = ref('1')
const handleSelect = (key, keyPath) => {
  console.log(key, keyPath)
}
</script>

<template>
  <el-container class="layout-container-demo" style="height: 100vh; display: flex; flex-direction: column;">
    <!-- Header占上方一整行 -->
    <el-header style="height: 150px;">
      <!-- 图片完全占据header -->
      <img src="/images/background.png" alt="博客头部图片" class="full-header-image">
    </el-header>

    <!-- 下方容器包含侧边栏和主内容 -->
    <el-container style="flex: 1; display: flex; min-height: 0;">
      <el-aside width="200px">
        <!-- 侧边栏内容保持不变 -->
        <el-radio-group v-model="isCollapse" style="margin-bottom: 20px">
          <el-radio-button :value="false">展开</el-radio-button>
          <el-radio-button :value="true">收起</el-radio-button>
        </el-radio-group>
        <el-menu
          default-active="/homepage"
          class="el-menu-vertical-demo"
          :collapse="isCollapse"
          @open="handleOpen"
          @close="handleClose"
          router  
        >
          <el-menu-item index="/homepage">
            <el-icon><IconMenu /></el-icon>
            <template #title>首页</template>
          </el-menu-item>
          <el-menu-item index="/article">
            <el-icon><Document /></el-icon>
            <template #title>文章管理</template>
          </el-menu-item>
          <el-menu-item index="/setting">
            <el-icon><Setting /></el-icon>
            <template #title>系统设置</template>
          </el-menu-item>
          <el-menu-item index="/user">
            <el-icon>
              <Avatar />
            </el-icon>
            <template #title>用户信息</template>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <el-main style="display: flex; flex-direction: column; overflow: hidden;">
        <div style="flex: 1; overflow-y: auto;">
          <router-view />
        </div>

        <!-- 页脚信息 -->
        <div class="homepage-footer">
          <p>© 2025 Xuwatermelon | 分享后端技术与生活感悟</p>
          <div class="footer-icon-container">
            <a href="https://github.com/xuwatermelon" target="_blank" rel="noopener noreferrer" class="github-link">
              <img src="public\images\github.svg" alt="项目地址" />
            </a>
          </div>
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>



/* 现代化配色方案 */
.layout-container-demo .el-header {
  position: relative; /* 设置定位为相对定位 */
  padding: 0 !important; /* 移除所有内边距 */
  margin: 0; /* 移除所有外边距 */
  height: 200px; /* 固定header高度，可以根据需要调整 */
  background: none; /* 移除背景色 */
  box-shadow: none; /* 移除阴影 */
  display: block; /* 使用块级显示 */
  overflow: hidden; /* 隐藏可能超出容器的内容 */
}

/* 图片完全占据header */
.full-header-image {
  width: 100%; /* 宽度充满整个header */
  height: 100%; /* 高度充满整个header */
  object-fit: cover; /* 图片铺满容器，保持比例，可能裁剪部分内容 */
  display: block; /* 确保没有多余的空间 */
}

/* 响应式设计，确保在不同设备上图片都能良好显示 */
@media (max-width: 768px) {
  .layout-container-demo .el-header {
    height: 150px; /* 小屏幕时减小header高度 */
  }
}

@media (max-width: 480px) {
  .layout-container-demo .el-header {
    height: 100px; /* 超小屏幕时进一步减小header高度 */
  }
}

/* 现代化配色方案 */
.layout-container-demo .el-header {
  position: relative;
 
  display: flex; /* 使用flex布局 */
  align-items: center; /* 垂直居中 */
  justify-content: center; /* 水平居中 */
  padding: 10px 0; /* 添加上下内边距 */
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1); /* 添加阴影效果 */
}

/* 图片容器样式 */
.header-image-container {
  max-width: 100%;
  overflow: hidden;
  display: flex;
  justify-content: center;
}

/* 图片样式优化 */
.header-image {
  height: auto; /* 高度自动，保持比例 */
  max-height: 120px; /* 最大高度，防止图片过高 */
  width: auto; /* 宽度自动，保持比例 */
  max-width: 90%; /* 最大宽度，避免超出容器 */
  object-fit: contain; /* 保持图片比例，确保完整显示 */
  transition: all 0.3s ease; /* 添加过渡效果 */
  border-radius: 8px; /* 添加圆角 */
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1); /* 添加图片阴影 */
}

/* 鼠标悬停效果 */
.header-image:hover {
  transform: scale(1.02); /* 轻微放大 */
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15); /* 增强阴影 */
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-image {
    max-height: 100px; /* 小屏幕时减小最大高度 */
  }
  
  .layout-container-demo .el-header {
    padding: 5px 0; /* 小屏幕时减小内边距 */
  }
}

@media (max-width: 480px) {
  .header-image {
    max-height: 80px; /* 超小屏幕时进一步减小高度 */
  }
}

.layout-container-demo .el-aside {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); /* 设置紫色渐变背景 */
  color: white; /* 设置文字颜色为白色 */
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.05); /* 添加右侧阴影效果 */
}

/* 侧边栏菜单样式 */
.layout-container-demo .el-aside .el-menu {
  border-right: none; /* 移除右侧边框 */
  background: transparent; /* 设置背景为透明 */
}

.layout-container-demo .el-main {
  padding: 20px; /* 设置内边距 */
  background-color: #f8f9fa; /* 设置浅灰色背景 */
}




/* 侧边栏菜单样式增强 */
.el-menu-vertical-demo:not(.el-menu--collapse) {
  width: 200px; /* 侧边栏展开时的宽度 */
  min-height: 400px; /* 侧边栏最小高度 */
}

.el-menu--vertical > .el-menu-item:not(:last-child) {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1); /* 为非最后一个菜单项添加底部边框 */
}

.el-menu-vertical-demo .el-menu-item {
  color: white !important; /* 设置侧边栏菜单项文字颜色为白色 */
  opacity: 0.9; /* 设置透明度 */
  transition: all 0.3s ease; /* 添加过渡动画效果 */
}

.el-menu-vertical-demo .el-menu-item:hover {
  background-color: rgba(255, 255, 255, 0.2) !important; /* 鼠标悬停时背景颜色变为半透明 */
  opacity: 1; /* 鼠标悬停时透明度变为1 */
}

.el-menu-vertical-demo .el-menu-item.is-active {
  background-color: rgba(255, 255, 255, 0.3) !important; /* 当前活动项背景颜色为半透明 */
}

/* 按钮样式 */
.el-radio-button__inner {
  background-color: rgba(255, 255, 255, 0.2); /* 设置单选按钮背景颜色为半透明 */
  border-color: rgba(255, 255, 255, 0.3); /* 设置单选按钮边框颜色为半透明 */
  color: white; /* 设置单选按钮文字颜色为白色 */
}

.el-radio-button__orig-radio:checked + .el-radio-button__inner {
  background-color: white; /* 选中状态下单选按钮背景颜色为白色 */
  color: #667eea; /* 选中状态下单选按钮文字颜色为紫色 */
  border-color: white; /* 选中状态下单选按钮边框颜色为白色 */
}


/* 页脚样式 */
.homepage-footer {
  padding: 20px 0;
  text-align: center;
  background-color: #f8f9fa;
  border-top: 1px solid #e9ecef;
  flex-shrink: 0;
}

.homepage-footer p {
  margin: 0 0 15px 0;
  color: #6c757d;
  font-size: 15px; /* 放大文字 */
  font-weight: 500;
}

.footer-icon-container {
  display: flex;
  justify-content: center;
}

.github-link {
  display: inline-block;
}

.github-link:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.github-link img {
  width: 40px; /* 设置图标宽度 */
  height: 40px; /* 设置图标高度 */
}

/* 响应式设计 */
@media (max-width: 768px) {
  .footer-content {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
  
  .homepage-footer p {
    font-size: 12px;
  }
}
</style>
