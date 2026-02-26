<template>
  <div class="live-preview">
    <div class="preview-header">
      <div class="header-left">
        <span class="preview-title">实时预览</span>
        <el-tag :type="configScore.color" size="small">
          配置评分：{{ configScore.score }} 分 ({{ configScore.level }})
        </el-tag>
      </div>
      <div class="header-right">
        <el-button
          size="small"
          @click="showSuggestions = !showSuggestions"
          :type="configScore.total > 0 ? 'warning' : 'info'"
        >
          <el-icon><Warning /></el-icon>
          {{ configScore.total }} 条建议
        </el-button>
        <el-button
          size="small"
          @click="refreshPreview"
        >
          <el-icon><Refresh /></el-icon>
          刷新
        </el-button>
      </div>
    </div>

    <!-- 智能提示面板 -->
    <transition name="slide-down">
      <div v-show="showSuggestions" class="suggestions-panel">
        <div class="suggestions-header">
          <span class="suggestions-title">配置建议</span>
          <el-button
            text
            size="small"
            @click="showSuggestions = false"
          >
            收起
          </el-button>
        </div>
        
        <div v-if="suggestions.length === 0" class="no-suggestions">
          <el-icon class="success-icon"><CircleCheck /></el-icon>
          <span>配置完美！没有需要优化的地方</span>
        </div>
        
        <div v-else class="suggestions-list">
          <el-alert
            v-for="(suggestion, index) in suggestions"
            :key="index"
            :type="suggestion.type"
            :closable="false"
            class="suggestion-item"
          >
            <template #title>
              <div class="suggestion-title">
                <span class="level-badge" :class="`level-${suggestion.level}`">
                  {{ suggestion.level === 'high' ? '高' : suggestion.level === 'medium' ? '中' : '低' }}
                </span>
                {{ suggestion.title }}
              </div>
            </template>
            <div class="suggestion-content">
              <p class="suggestion-message">{{ suggestion.message }}</p>
              <p class="suggestion-action">💡 {{ suggestion.action }}</p>
            </div>
          </el-alert>
        </div>
      </div>
    </transition>

    <!-- 预览内容 -->
    <div class="preview-content">
      <div v-if="previewConfig.headers.length === 0" class="preview-empty">
        <el-empty description="请先添加字段并勾选列表场景">
          <el-button type="primary" @click="$emit('add-field')">
            添加字段
          </el-button>
        </el-empty>
      </div>
      
      <div v-else class="preview-table">
        <AiTableModules
          :data="mockData"
          :headers="previewConfig.headers"
          :loading="false"
          :pager="previewConfig.pager"
          :searchFields="previewConfig.searchFields"
          :searchFieldsNumber="2"
          :rowActions="previewConfig.rowActions"
          :rowActionsFixed="config.rowActionsFixed"
          :handleSearch="handlePreviewSearch"
          :handleReset="handlePreviewReset"
          :handleAdd="config.hasAddButton ? handlePreviewAdd : null"
          :handleDelete="config.hasDeleteButton ? handlePreviewDelete : null"
          :handlePageChange="handlePreviewPageChange"
          :handleSizeChange="handlePreviewSizeChange"
          :handleRowAction="handlePreviewRowAction"
          :handleSelectionChange="config.hasSelection ? handlePreviewSelectionChange : null"
          :draggable="config.draggable"
          :expandable="config.expandable"
          height="calc(100vh - 300px)"
        >
          <!-- 展开行插槽 -->
          <template v-if="config.expandable" #expand="{ row }">
            <div style="padding: 12px;">
              <el-descriptions :column="2" border>
                <el-descriptions-item label="展开内容">
                  这是展开行的自定义内容区域
                </el-descriptions-item>
              </el-descriptions>
            </div>
          </template>
        </AiTableModules>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Warning, Refresh, CircleCheck } from '@element-plus/icons-vue'
import AiTableModules from '../../../components/ai-table-modules/index.vue'
import { generateMockData } from '../utils/mockDataGenerator'
import { validateConfig, getConfigScore } from '../utils/configValidator'

const props = defineProps({
  config: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['add-field'])

// 智能提示
const showSuggestions = ref(true)
const suggestions = computed(() => validateConfig(props.config))
const configScore = computed(() => getConfigScore(props.config))

// 模拟数据
const mockData = ref([])

// 预览配置（从config提取）
const previewConfig = computed(() => {
  // 提取列表字段
  const headers = props.config.fields
    .filter(f => f.scenes.includes('list'))
    .map(f => {
      const header = {
        prop: f.prop,
        label: f.label,
        ...f.table
      }
      
      // 处理枚举
      if (f.table.useDict && f.table.dictItems) {
        header.dict = f.table.dictItems
      }
      
      // 清理不需要的属性
      delete header.useDict
      delete header.dictItems
      delete header.useSlot
      if (!header.dict || header.dict.length === 0) {
        delete header.dict
      }
      if (!header.slotName) {
        delete header.slotName
      }
      
      return header
    })
  
  // 提取操作按钮
  const rowActions = []
  if (props.config.hasRowActions) {
    if (props.config.hasDetailAction) {
      rowActions.push({ key: 'detail', label: '详情', type: 'primary' })
    }
    if (props.config.hasEditAction) {
      rowActions.push({ key: 'edit', label: '编辑', type: 'primary' })
    }
    if (props.config.rowActions) {
      rowActions.push(...props.config.rowActions)
    }
  }
  
  // 提取检索字段
  const searchFields = props.config.fields
    .filter(f => f.scenes.includes('search'))
    .map(f => ({
      prop: f.prop,
      label: f.label,
      type: f.search.type,
      placeholder: f.search.placeholder || `请${f.search.type === 'select' ? '选择' : '输入'}${f.label}`,
      options: f.search.options || []
    }))
  
  return {
    headers,
    searchFields,
    rowActions,
    pager: {
      current: 1,
      pageSize: 10,
      total: 50
    }
  }
})

// 生成模拟数据
const refreshPreview = () => {
  mockData.value = generateMockData(props.config, 10)
}

// 监听配置变化自动刷新预览
watch(() => props.config.fields, () => {
  refreshPreview()
}, { deep: true })

// 初始化
refreshPreview()

// 预览事件处理（模拟）
const handlePreviewSearch = (params) => {
  ElMessage.success('搜索功能（预览模式）')
}

const handlePreviewReset = () => {
  ElMessage.info('重置功能（预览模式）')
}

const handlePreviewAdd = () => {
  ElMessage.success('新增功能（预览模式）')
}

const handlePreviewDelete = (rows) => {
  ElMessage.warning(`删除 ${rows.length} 条数据（预览模式）`)
}

const handlePreviewPageChange = (page) => {
  ElMessage.info(`切换到第 ${page} 页（预览模式）`)
}

const handlePreviewSizeChange = (size) => {
  ElMessage.info(`每页显示 ${size} 条（预览模式）`)
}

const handlePreviewRowAction = (actionKey, row) => {
  ElMessage.success(`${actionKey} 操作（预览模式）`)
}

const handlePreviewSelectionChange = (selection) => {
  console.log('选中行变化（预览模式）:', selection)
}
</script>

<style scoped>
.live-preview {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e4e7ed;
  background: #fafafa;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.preview-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.header-right {
  display: flex;
  gap: 8px;
}

/* 建议面板 */
.suggestions-panel {
  border-bottom: 1px solid #e4e7ed;
  background: #f9fafb;
  max-height: 300px;
  overflow-y: auto;
}

.suggestions-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 20px;
  background: #fff3e0;
  border-bottom: 1px solid #ffe0b2;
}

.suggestions-title {
  font-size: 14px;
  font-weight: 600;
  color: #e65100;
}

.no-suggestions {
  padding: 24px;
  text-align: center;
  color: #67c23a;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.success-icon {
  font-size: 24px;
}

.suggestions-list {
  padding: 12px;
}

.suggestion-item {
  margin-bottom: 12px;
}

.suggestion-item:last-child {
  margin-bottom: 0;
}

.suggestion-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}

.level-badge {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 12px;
  color: #fff;
}

.level-high {
  background: #f56c6c;
}

.level-medium {
  background: #e6a23c;
}

.level-low {
  background: #909399;
}

.suggestion-content {
  margin-top: 8px;
}

.suggestion-message {
  margin: 0 0 8px 0;
  color: #606266;
  font-size: 13px;
}

.suggestion-action {
  margin: 0;
  color: #409eff;
  font-size: 13px;
  font-weight: 500;
}

/* 预览内容 */
.preview-content {
  flex: 1;
  overflow: hidden;
  background: #f5f5f5;
}

.preview-empty {
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.preview-table {
  height: 100%;
  overflow: auto;
}

/* 动画 */
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}
</style>
