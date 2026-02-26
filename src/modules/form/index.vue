<template>
  <div class="form-generator">
    <!-- 顶部操作栏 -->
    <div class="top-bar">
      <div class="top-bar-left">
        <span class="page-title">列表页面配置生成器</span>
        <el-input
          v-model="config.pageName"
          placeholder="请输入页面名称（例如：用户管理）"
          style="width: 280px;"
          clearable
        />
      </div>
      <div class="top-bar-right">
        <el-button
          :type="showPreview ? 'info' : 'primary'"
          @click="showPreview = !showPreview"
        >
          <el-icon>
            <View />
          </el-icon>
          {{ showPreview ? '隐藏预览' : '显示预览' }}
        </el-button>
        <el-button
          :type="showDocSidebar ? 'info' : 'success'"
          @click="showDocSidebar = !showDocSidebar"
        >
          <el-icon>
            <Reading />
          </el-icon>
          {{ showDocSidebar ? '隐藏文档' : '组件文档' }}
        </el-button>
        <el-button
          type="primary"
          @click="generateCode"
        >
          <el-icon>
            <Promotion />
          </el-icon>
          生成代码
        </el-button>
        <el-button
          type="info"
          @click="showGuideDrawer = true"
        >
          <el-icon>
            <Document />
          </el-icon>
          使用指南
        </el-button>
      </div>
    </div>

    <!-- 主内容区：左右分栏 -->
    <div class="main-container">
      <!-- 左侧配置区 -->
      <div
        class="config-panel"
        :class="{ 'with-preview': showPreview }"
      >
        <el-card class="config-card">
          <el-collapse
            v-model="activeCollapse"
            class="config-collapse"
          >
        <!-- 顶部按钮配置 -->
        <el-collapse-item name="buttons">
          <template #title>
            <span>🔘 顶部按钮 <el-tag
                size="small"
                type="info"
              >{{ getButtonCount() }}个</el-tag></span>
          </template>
          <ButtonConfig v-model="config" />
        </el-collapse-item>

        <!-- 字段配置（统一管理列表、表单、检索、详情） -->
        <el-collapse-item name="fields">
          <template #title>
            <span>📝 字段配置 <el-tag
                size="small"
                type="warning"
              >{{ config.fields.length }}个字段</el-tag></span>
          </template>
          <FieldsConfig v-model="config" />
        </el-collapse-item>

            <!-- 操作列配置 -->
            <el-collapse-item name="actions">
              <template #title>
                <span>⚙️ 操作列 <el-tag
                    size="small"
                    type="danger"
                  >{{ getActionsCount() }}个</el-tag></span>
              </template>
              <ActionsConfig v-model="config" />
            </el-collapse-item>
          </el-collapse>
        </el-card>
      </div>

      <!-- 右侧预览区 -->
      <transition name="slide-left">
        <div
          v-show="showPreview"
          class="preview-panel"
        >
          <LivePreview
            :config="config"
            @add-field="handleAddField"
          />
        </div>
      </transition>

      <!-- 文档侧边栏 -->
      <transition name="slide-right">
        <div
          v-show="showDocSidebar"
          class="doc-sidebar"
        >
          <DocumentSidebar @close="showDocSidebar = false" />
        </div>
      </transition>
    </div>

    <!-- 代码生成抽屉 -->
    <CodeDrawer
      v-model="showCodeDrawer"
      :generated-code="generatedCode"
      :page-name="config.pageName"
    />

    <!-- 属性说明抽屉 -->
    <el-drawer
      v-model="showPropertyDrawer"
      title="📚 属性说明"
      size="50%"
      direction="rtl"
    >
      <PropertyDocs :config="config" />
    </el-drawer>

    <!-- 使用指南抽屉 -->
    <el-drawer
      v-model="showGuideDrawer"
      title="📖 使用指南"
      size="50%"
      direction="rtl"
    >
      <GuideContent />
    </el-drawer>
  </div>
</template>

<script setup>
import { reactive, ref } from "vue"
import { ElMessage } from "element-plus"
import { Promotion, Reading, Document, View } from '@element-plus/icons-vue'
import ButtonConfig from "./components/ButtonConfig.vue"
import FieldsConfig from "./components/FieldsConfig.vue"
import ActionsConfig from "./components/ActionsConfig.vue"
import PropertyDocs from "./components/PropertyDocs.vue"
import GuideContent from "./components/GuideContent.vue"
import CodeDrawer from "./components/CodeDrawer.vue"
import LivePreview from "./components/LivePreview.vue"
import DocumentSidebar from "./components/DocumentSidebar.vue"
import { generateCompleteVueCode } from "./utils/codeGenerator"

const config = reactive({
  pageName: "列表页面",
  hasAddButton: true,
  hasDeleteButton: true,
  hasImportButton: false,
  importApi: "/api/import",
  hasToolbarSlot: false,
  hasSearchSlot: false,
  hasSelection: false,
  draggable: false,
  expandable: false,
  // 统一的字段配置（替代原来的 headers、drawerFormFields 和 searchFields）
  fields: [],
  hasRowActions: true,
  rowActionsWidth: null,
  rowActionsFixed: "right",
  hasDetailAction: true,
  hasEditAction: true,
  rowActions: []
})

const showCodeDrawer = ref(false)
const showPropertyDrawer = ref(false)
const showGuideDrawer = ref(false)
const showPreview = ref(true) // 默认显示预览
const showDocSidebar = ref(false) // 文档侧边栏
const generatedCode = ref("")
const activeCollapse = ref(["buttons", "fields", "actions"])

// 添加字段（从预览区触发）
const handleAddField = () => {
  // 滚动到字段配置区域
  activeCollapse.value = ["fields"]
  setTimeout(() => {
    const fieldsSection = document.querySelector('.config-collapse')
    if (fieldsSection) {
      fieldsSection.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, 100)
}

// 计算按钮数量
const getButtonCount = () => {
  let count = 0
  if (config.hasAddButton) count++
  if (config.hasDeleteButton) count++
  if (config.hasImportButton) count++
  return count
}

// 计算操作列按钮数量
const getActionsCount = () => {
  if (!config.hasRowActions) return 0
  let count = config.rowActions.length
  if (config.hasDetailAction) count++
  if (config.hasEditAction) count++
  return count
}

const generateCode = () => {
  if (config.fields.length === 0) {
    ElMessage.warning("请至少添加一个字段")
    return
  }

  // 检查是否有字段适用于列表
  const hasListFields = config.fields.some(f => f.scenes.includes('list'))
  if (!hasListFields) {
    ElMessage.warning("请至少配置一个适用于列表的字段")
    return
  }

  generatedCode.value = generateCompleteVueCode(config)
  showCodeDrawer.value = true
}

</script>

<style scoped>
.form-generator {
  height: 100%;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
  overflow: hidden;
}

/* 顶部操作栏 */
.top-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
  flex-shrink: 0;
}

.top-bar-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.page-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  white-space: nowrap;
}

.top-bar-right {
  display: flex;
  gap: 12px;
}

/* 主内容区 */
.main-container {
  flex: 1;
  display: flex;
  overflow: hidden;
}

.config-panel {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  transition: all 0.3s;
  min-width: 400px;
}

.config-panel.with-preview {
  flex: 0 0 50%;
  max-width: 50%;
}

.config-card {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
  flex: 1;
  min-width: 0;
}

.header-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  white-space: nowrap;
}

.header-buttons {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.config-collapse {
  border: none !important;
}

.config-collapse :deep(.el-collapse-item__header) {
  font-size: 16px;
  font-weight: 600;
  padding: 12px 16px;
  background-color: #f5f7fa;
  border-radius: 4px;
  margin-bottom: 8px;
  transition: all 0.3s;
}

.config-collapse :deep(.el-collapse-item__header:hover) {
  background-color: #e6f7ff;
}

.config-collapse :deep(.el-collapse-item__wrap) {
  border: none;
}

.config-collapse :deep(.el-collapse-item__content) {
  padding: 16px;
  background-color: #fafafa;
  border-radius: 4px;
  margin-bottom: 12px;
}

.config-collapse :deep(.el-card) {
  transition: all 0.3s;
}

.config-collapse :deep(.el-card:hover) {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

/* 预览面板 */
.preview-panel {
  flex: 0 0 50%;
  max-width: 50%;
  border-left: 1px solid #e4e7ed;
  overflow: hidden;
}

/* 动画 */
.slide-left-enter-active,
.slide-left-leave-active {
  transition: all 0.3s ease;
}

.slide-left-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-left-leave-to {
  opacity: 0;
  transform: translateX(50px);
}

/* 文档侧边栏 */
.doc-sidebar {
  flex: 0 0 400px;
  width: 400px;
  border-left: 1px solid #e4e7ed;
  overflow: hidden;
  background: #fff;
  box-shadow: -2px 0 8px rgba(0, 0, 0, 0.08);
}

/* 文档侧边栏动画 */
.slide-right-enter-active,
.slide-right-leave-active {
  transition: all 0.3s ease;
}

.slide-right-enter-from {
  opacity: 0;
  transform: translateX(50px);
}

.slide-right-leave-to {
  opacity: 0;
  transform: translateX(50px);
}
</style>
