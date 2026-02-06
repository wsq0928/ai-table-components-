<template>
  <div class="form-generator">
    <el-card class="config-card">
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <span class="header-title">列表页面配置生成器</span>
            <el-input
              v-model="config.pageName"
              placeholder="请输入页面名称（例如：用户管理）"
              style="width: 300px;"
              clearable
            />
          </div>
          <div class="header-buttons">
            <el-button
              type="primary"
              size="large"
              @click="generateCode"
            >
              <el-icon>
                <Promotion />
              </el-icon>
              生成代码
            </el-button>
            <el-button
              type="success"
              size="large"
              @click="showPropertyDrawer = true"
            >
              <el-icon>
                <Reading />
              </el-icon>
              属性说明
            </el-button>
            <el-button
              type="info"
              size="large"
              @click="showGuideDrawer = true"
            >
              <el-icon>
                <Document />
              </el-icon>
              使用指南
            </el-button>
          </div>
        </div>
      </template>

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

        <!-- 检索条件配置 -->
        <el-collapse-item name="search">
          <template #title>
            <span>🔍 检索条件 <el-tag
                size="small"
                type="success"
              >{{ config.searchFields.length }}个</el-tag></span>
          </template>
          <SearchFieldsConfig v-model="config" />
        </el-collapse-item>

        <!-- 表头配置 -->
        <el-collapse-item name="headers">
          <template #title>
            <span>📊 表头配置 <el-tag
                size="small"
                type="warning"
              >{{ config.headers.length }}个</el-tag></span>
          </template>
          <HeadersConfig v-model="config" />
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

        <!-- 抽屉表单配置 -->
        <el-collapse-item name="drawer">
          <template #title>
            <span>📝 抽屉表单 <el-tag
                size="small"
                type="primary"
              >{{ config.drawerFormFields.length }}个字段</el-tag></span>
          </template>
          <DrawerFormConfig v-model="config" />
        </el-collapse-item>
      </el-collapse>
    </el-card>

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
import { Promotion, Reading, Document } from '@element-plus/icons-vue'
import ButtonConfig from "./components/ButtonConfig.vue"
import SearchFieldsConfig from "./components/SearchFieldsConfig.vue"
import HeadersConfig from "./components/HeadersConfig.vue"
import ActionsConfig from "./components/ActionsConfig.vue"
import DrawerFormConfig from "./components/DrawerFormConfig.vue"
import PropertyDocs from "./components/PropertyDocs.vue"
import GuideContent from "./components/GuideContent.vue"
import CodeDrawer from "./components/CodeDrawer.vue"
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
  searchFields: [],
  headers: [],
  hasRowActions: true,
  rowActionsWidth: null,
  rowActionsFixed: "right",
  hasDetailAction: true,
  hasEditAction: true,
  rowActions: [],
  // 抽屉表单
  hasDrawerForm: false,
  drawerFormFields: []
})

const showCodeDrawer = ref(false)
const showPropertyDrawer = ref(false)
const showGuideDrawer = ref(false)
const generatedCode = ref("")
const activeCollapse = ref(["buttons", "search", "headers", "actions", "drawer"])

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
  if (config.headers.length === 0) {
    ElMessage.warning("请至少添加一个表头")
    return
  }
  if (config.hasDrawerForm && config.drawerFormFields.length === 0) {
    ElMessage.warning("请至少添加一个表单字段")
    return
  }
  generatedCode.value = generateCompleteVueCode(config)
  showCodeDrawer.value = true
}

</script>

<style scoped>
.form-generator {
  padding: 20px;
  height: 100%;
  overflow-y: auto;
  background-color: #f5f5f5;
}

.config-card {
  max-width: 1200px;
  margin: 0 auto;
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
</style>
