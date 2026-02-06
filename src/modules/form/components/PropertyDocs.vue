<template>
  <div class="docs-container">
    <!-- 搜索框 -->
    <div class="search-bar">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索属性（如：多选、selection、拖拽、form-data）"
        clearable
        prefix-icon="Search"
        @input="handleSearch"
      />
    </div>

    <!-- 属性列表 -->
    <div class="properties-list">
      <div
        v-for="category in filteredProperties"
        :key="category.title"
        class="property-category"
      >
        <h3 class="category-title">{{ category.title }}</h3>
        <div
          v-for="prop in category.properties"
          :key="prop.key"
          class="property-item"
          :class="{ 'property-enabled': prop.isEnabled, 'property-disabled': !prop.isEnabled }"
        >
          <div class="property-header">
            <span class="property-status">{{ prop.isEnabled ? '✅' : '💡' }}</span>
            <code class="property-name">{{ prop.name }}</code>
            <el-tag
              v-if="prop.isEnabled"
              type="success"
              size="small"
            >已启用</el-tag>
            <el-tag
              v-else
              type="info"
              size="small"
            >可选</el-tag>
            <el-tag
              v-if="prop.required"
              type="danger"
              size="small"
            >必填</el-tag>
          </div>
          <div class="property-description">{{ prop.description }}</div>
          <div class="property-meta">
            <span class="meta-item"><strong>类型:</strong> {{ prop.type }}</span>
          </div>
          <div class="property-example">
            <strong>示例:</strong>
            <code>{{ prop.example }}</code>
          </div>
          <div
            v-if="!prop.isEnabled && prop.configLabel"
            class="property-enable-tip"
          >
            💡 开启方式：在左侧配置面板中找到"<strong>{{ prop.configLabel }}</strong>"并启用
          </div>
        </div>
      </div>
    </div>

    <!-- 空状态 -->
    <el-empty
      v-if="filteredProperties.length === 0"
      description="未找到匹配的属性"
      :image-size="80"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { getAllPropertiesByCategory, searchProperties } from '../utils/propertyDocs'

const props = defineProps({
  config: {
    type: Object,
    required: true
  }
})

const searchKeyword = ref('')
const allProperties = ref(getAllPropertiesByCategory(props.config))
const filteredProperties = ref(allProperties.value)

// 搜索处理
const handleSearch = () => {
  if (!searchKeyword.value) {
    filteredProperties.value = allProperties.value
  } else {
    filteredProperties.value = searchProperties(searchKeyword.value, props.config)
  }
}
</script>

<style scoped>
.docs-container {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 20px 20px 20px;
}

.search-bar {
  margin-bottom: 20px;
  position: sticky;
  top: 0;
  background: white;
  z-index: 10;
  padding: 10px 0;
}

.properties-list {
  flex: 1;
  overflow-y: auto;
}

.property-category {
  margin-bottom: 24px;
}

.category-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0 0 16px 0;
  color: #303133;
  border-bottom: 2px solid #409eff;
  padding-bottom: 8px;
}

.property-item {
  background: white;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  padding: 16px;
  margin-bottom: 12px;
  transition: all 0.3s;
}

.property-item:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.property-enabled {
  border-left: 4px solid #67c23a;
}

.property-disabled {
  border-left: 4px solid #909399;
  opacity: 0.85;
}

.property-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  flex-wrap: wrap;
}

.property-status {
  font-size: 18px;
}

.property-name {
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 14px;
  font-weight: 600;
  color: #409eff;
  background: #ecf5ff;
  padding: 4px 10px;
  border-radius: 4px;
}

.property-description {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 12px;
}

.property-meta {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
  font-size: 13px;
  color: #909399;
}

.meta-item strong {
  color: #606266;
}

.property-example {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  font-size: 13px;
  margin-bottom: 8px;
}

.property-example strong {
  display: block;
  margin-bottom: 6px;
  color: #606266;
}

.property-example code {
  font-family: 'Consolas', 'Monaco', monospace;
  color: #303133;
  display: block;
  word-break: break-all;
}

.property-enable-tip {
  background: #ecf5ff;
  border-left: 3px solid #409eff;
  padding: 10px 12px;
  border-radius: 4px;
  font-size: 13px;
  color: #409eff;
}

.property-enable-tip strong {
  color: #303133;
}
</style>
