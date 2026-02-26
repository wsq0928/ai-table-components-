<template>
  <div class="document-sidebar">
    <div class="sidebar-header">
      <span class="sidebar-title">组件文档</span>
      <el-button
        text
        size="small"
        @click="$emit('close')"
      >
        <el-icon>
          <Close />
        </el-icon>
      </el-button>
    </div>

    <!-- 搜索框 -->
    <div class="sidebar-search">
      <el-input
        v-model="searchKeyword"
        placeholder="搜索组件、属性、方法（如：多选、排序、handleAdd）"
        clearable
        @input="handleSearch"
      >
        <template #prefix>
          <el-icon>
            <Search />
          </el-icon>
        </template>
      </el-input>
    </div>

    <!-- 快速导航 -->
    <div class="quick-nav">
      <el-tag
        v-for="tag in quickTags"
        :key="tag.keyword"
        size="small"
        :type="tag.type"
        style="cursor: pointer; margin-right: 8px; margin-bottom: 8px;"
        @click="searchKeyword = tag.keyword; handleSearch()"
      >
        {{ tag.label }}
      </el-tag>
    </div>

    <!-- 文档内容 -->
    <div class="sidebar-content">
      <!-- 组件列表 -->
      <div
        v-for="component in filteredComponents"
        :key="component.name"
        class="component-section"
      >
        <div
          class="component-header"
          @click="toggleComponent(component.name)"
        >
          <span class="component-icon">{{ component.icon }}</span>
          <span class="component-name">{{ component.name }}</span>
          <el-icon
            class="expand-icon"
            :class="{ 'is-expanded': expandedComponents.includes(component.name) }"
          >
            <ArrowRight />
          </el-icon>
        </div>

        <transition name="expand">
          <div
            v-show="expandedComponents.includes(component.name)"
            class="component-content"
          >
            <div class="component-desc">{{ component.description }}</div>

            <!-- 表单字段配置说明（特殊组件） -->
            <div
              v-if="component.formFieldConfig"
              class="config-section"
            >
              <div class="section-title">表单字段配置属性</div>
              <div class="config-desc">
                {{ component.formFieldConfig.description }}</div>
              <div
                v-for="prop in component.formFieldConfig.properties"
                :key="prop.name"
                class="config-item"
              >
                <div class="config-header">
                  <code class="config-name">{{ prop.name }}</code>
                  <el-tag
                    size="small"
                    :type="prop.required ? 'danger' : 'info'"
                  >
                    {{ prop.required ? '必需' : '可选' }}
                  </el-tag>
                </div>
                <div class="config-type">类型：<code>{{ prop.type }}</code></div>
                <div class="config-desc-text">{{ prop.description }}</div>
                <div class="config-example">示例：<code>{{ prop.example }}</code>
                </div>
              </div>
            </div>

            <!-- 属性列表 -->
            <div
              v-if="component.props && component.props.length > 0"
              class="props-section"
            >
              <div class="section-title">Props 属性</div>
              <div
                v-for="prop in component.props"
                :key="prop.name"
                class="prop-item"
              >
                <div class="prop-header">
                  <code class="prop-name">{{ prop.name }}</code>
                  <el-tag
                    size="small"
                    :type="prop.required ? 'danger' : 'info'"
                  >
                    {{ prop.required ? '必需' : '可选' }}
                  </el-tag>
                </div>
                <div class="prop-desc">{{ prop.description }}</div>
                <div class="prop-meta">
                  <span class="meta-item">类型：<code>{{ prop.type }}</code></span>
                  <span
                    v-if="prop.default"
                    class="meta-item"
                  >默认：<code>{{ prop.default }}</code></span>
                </div>
                <div
                  v-if="prop.example"
                  class="prop-example"
                >
                  <span class="example-label">示例：</span>
                  <code class="example-code">{{ prop.example }}</code>
                </div>
              </div>
            </div>

            <!-- 方法列表 -->
            <div
              v-if="component.methods && component.methods.length > 0"
              class="methods-section"
            >
              <div class="section-title">Methods 方法</div>
              <div
                v-for="method in component.methods"
                :key="method.name"
                class="method-item"
              >
                <code
                  class="method-name">{{ method.name }}({{ method.params }})</code>
                <div class="method-desc">{{ method.description }}</div>
                <div
                  v-if="method.example"
                  class="method-example"
                >
                  示例：<code>{{ method.example }}</code>
                </div>
              </div>
            </div>

            <!-- 插槽列表 -->
            <div
              v-if="component.slots && component.slots.length > 0"
              class="slots-section"
            >
              <div class="section-title">Slots 插槽</div>
              <div
                v-for="slot in component.slots"
                :key="slot.name"
                class="slot-item"
              >
                <code class="slot-name">#{{ slot.name }}</code>
                <div class="slot-desc">{{ slot.description }}</div>
                <div
                  v-if="slot.params"
                  class="slot-params"
                >
                  参数：<code>{{ slot.params }}</code>
                </div>
                <div
                  v-if="slot.example"
                  class="slot-example"
                >
                  示例：
                  <pre class="example-code">{{ slot.example }}</pre>
                </div>
              </div>
            </div>

            <!-- 表单字段类型列表（仅AddReuse组件） -->
            <div
              v-if="component.formFieldTypes && component.formFieldTypes.length > 0"
              class="types-section"
            >
              <div class="section-title">Form Field Types 表单字段类型（type）</div>
              <div class="types-grid">
                <div
                  v-for="type in component.formFieldTypes"
                  :key="type.value"
                  class="type-item"
                >
                  <div class="type-header">
                    <code class="type-value">{{ type.value }}</code>
                    <span class="type-label">{{ type.label }}</span>
                  </div>
                  <div class="type-desc">{{ type.description }}</div>
                </div>
              </div>
            </div>

            <!-- 校验规则列表（仅AddReuse组件） -->
            <div
              v-if="component.validators && component.validators.length > 0"
              class="validators-section"
            >
              <div class="section-title">Validators 内置校验规则（validator）</div>
              <div class="validators-grid">
                <div
                  v-for="validator in component.validators"
                  :key="validator.value"
                  class="validator-item"
                >
                  <div class="validator-header">
                    <code class="validator-value">{{ validator.value }}</code>
                    <span class="validator-label">{{ validator.label }}</span>
                  </div>
                  <div class="validator-desc">{{ validator.description }}</div>
                  <div
                    v-if="validator.example"
                    class="validator-example"
                  >
                    示例：<code>{{ validator.example }}</code>
                  </div>
                </div>
              </div>
            </div>

            <!-- Options模板（仅AddReuse组件） -->
            <div
              v-if="component.optionsTemplate"
              class="template-section"
            >
              <div class="section-title">Options 配置模板</div>
              <div class="template-item">
                <div class="template-desc">
                  {{ component.optionsTemplate.description }}</div>
                <div class="template-format">
                  <strong>格式：</strong>
                  <code>{{ component.optionsTemplate.format }}</code>
                </div>
                <div class="template-example">
                  <strong>示例：</strong>
                  <pre
                    class="example-code">{{ component.optionsTemplate.example }}</pre>
                </div>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- 空状态 -->
      <el-empty
        v-if="filteredComponents.length === 0"
        description="未找到相关文档"
        :image-size="80"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Close, Search, ArrowRight } from '@element-plus/icons-vue'
import { componentsDoc } from '../utils/componentsDoc'

defineEmits(['close'])

// 搜索关键词
const searchKeyword = ref('')

// 展开的组件
const expandedComponents = ref(['AiTableModules'])

// 快速标签
const quickTags = [
  { label: '列表多选', keyword: 'selection', type: 'primary' },
  { label: '拖拽排序', keyword: 'drag', type: 'success' },
  { label: '展开行', keyword: 'expand', type: 'warning' },
  { label: '插槽', keyword: 'slot', type: 'info' },
  { label: '搜索', keyword: 'search', type: 'primary' },
  { label: '分页', keyword: 'page', type: 'success' }
]

// 筛选后的组件
const filteredComponents = ref(componentsDoc)

// 切换组件展开/收起
const toggleComponent = (name) => {
  const index = expandedComponents.value.indexOf(name)
  if (index > -1) {
    expandedComponents.value.splice(index, 1)
  } else {
    expandedComponents.value.push(name)
  }
}

// 搜索处理
const handleSearch = () => {
  if (!searchKeyword.value) {
    filteredComponents.value = componentsDoc
    return
  }

  const keyword = searchKeyword.value.toLowerCase()
  filteredComponents.value = componentsDoc.filter(component => {
    // 搜索组件名和描述
    if (component.name.toLowerCase().includes(keyword) ||
      component.description.toLowerCase().includes(keyword)) {
      return true
    }

    // 搜索属性
    if (component.props) {
      const hasMatchProp = component.props.some(prop =>
        prop.name.toLowerCase().includes(keyword) ||
        prop.description.toLowerCase().includes(keyword)
      )
      if (hasMatchProp) return true
    }

    // 搜索方法
    if (component.methods) {
      const hasMatchMethod = component.methods.some(method =>
        method.name.toLowerCase().includes(keyword) ||
        method.description.toLowerCase().includes(keyword)
      )
      if (hasMatchMethod) return true
    }

    // 搜索插槽
    if (component.slots) {
      const hasMatchSlot = component.slots.some(slot =>
        slot.name.toLowerCase().includes(keyword) ||
        slot.description.toLowerCase().includes(keyword)
      )
      if (hasMatchSlot) return true
    }

    return false
  })

  // 自动展开搜索结果
  if (filteredComponents.value.length > 0) {
    expandedComponents.value = filteredComponents.value.map(c => c.name)
  }
}
</script>

<style scoped>
.document-sidebar {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.sidebar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #e4e7ed;
  background: #fafafa;
}

.sidebar-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

.sidebar-search {
  padding: 16px 20px;
  border-bottom: 1px solid #e4e7ed;
}

.quick-nav {
  padding: 12px 20px;
  border-bottom: 1px solid #e4e7ed;
  background: #f9fafb;
}

.sidebar-content {
  flex: 1;
  overflow-y: auto;
  padding: 12px;
}

/* 组件部分 */
.component-section {
  margin-bottom: 12px;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  overflow: hidden;
  background: #fff;
}

.component-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  background: #f5f7fa;
  cursor: pointer;
  transition: all 0.3s;
}

.component-header:hover {
  background: #e6f7ff;
}

.component-icon {
  font-size: 20px;
}

.component-name {
  flex: 1;
  font-size: 15px;
  font-weight: 600;
  color: #303133;
}

.expand-icon {
  transition: transform 0.3s;
}

.expand-icon.is-expanded {
  transform: rotate(90deg);
}

.component-content {
  padding: 16px;
  border-top: 1px solid #e4e7ed;
}

.component-desc {
  color: #606266;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 16px;
  padding: 12px;
  background: #f9fafb;
  border-radius: 4px;
}

/* 各种列表 */
.props-section,
.methods-section,
.slots-section {
  margin-top: 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #409eff;
  margin-bottom: 12px;
  padding-bottom: 6px;
  border-bottom: 2px solid #409eff;
}

/* 属性项 */
.prop-item,
.method-item,
.slot-item {
  padding: 12px;
  margin-bottom: 8px;
  background: #fafafa;
  border-radius: 4px;
  border-left: 3px solid #409eff;
}

.prop-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.prop-name,
.method-name,
.slot-name {
  font-family: "Consolas", "Monaco", monospace;
  font-size: 13px;
  font-weight: 600;
  color: #e83e8c;
  background: #fff;
  padding: 3px 8px;
  border-radius: 3px;
  border: 1px solid #ffe0f0;
}

.prop-desc,
.method-desc,
.slot-desc {
  color: #606266;
  font-size: 13px;
  line-height: 1.5;
  margin-bottom: 8px;
}

.prop-meta {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
}

.meta-item code {
  color: #303133;
  background: #fff;
  padding: 2px 6px;
  border-radius: 2px;
}

.prop-example,
.method-example,
.slot-example {
  font-size: 12px;
  color: #606266;
  background: #fff;
  padding: 8px;
  border-radius: 3px;
  margin-top: 8px;
}

.example-label {
  font-weight: 600;
  margin-right: 4px;
}

.example-code {
  font-family: "Consolas", "Monaco", monospace;
  color: #c7254e;
}

.slot-params {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
}

.slot-params code {
  color: #303133;
  background: #fff;
  padding: 2px 6px;
  border-radius: 2px;
}

pre.example-code {
  margin: 4px 0 0 0;
  padding: 8px;
  background: #f6f8fa;
  border-radius: 3px;
  overflow-x: auto;
  font-size: 12px;
  line-height: 1.5;
}

/* 表单类型列表样式 */
.types-section,
.validators-section,
.template-section {
  margin-top: 16px;
}

.types-grid,
.validators-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
}

.type-item,
.validator-item {
  padding: 10px;
  background: #fafafa;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
  transition: all 0.3s;
}

.type-item:hover,
.validator-item:hover {
  border-color: #409eff;
  box-shadow: 0 2px 8px rgba(64, 158, 255, 0.15);
}

.type-header,
.validator-header {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 6px;
}

.type-value,
.validator-value {
  font-family: "Consolas", "Monaco", monospace;
  font-size: 12px;
  font-weight: 600;
  color: #e83e8c;
  background: #fff;
  padding: 2px 6px;
  border-radius: 2px;
  display: inline-block;
}

.type-label,
.validator-label {
  font-size: 13px;
  font-weight: 600;
  color: #303133;
}

.type-desc,
.validator-desc {
  font-size: 12px;
  color: #606266;
  line-height: 1.4;
}

.validator-example {
  font-size: 11px;
  color: #909399;
  margin-top: 4px;
}

.validator-example code {
  color: #409eff;
  background: #ecf5ff;
  padding: 2px 4px;
  border-radius: 2px;
}

/* Options模板样式 */
.template-item {
  padding: 12px;
  background: #f9fafb;
  border-radius: 4px;
  border: 1px solid #e4e7ed;
}

.template-desc {
  font-size: 13px;
  color: #606266;
  margin-bottom: 8px;
}

.template-format {
  font-size: 12px;
  margin-bottom: 8px;
}

.template-format strong {
  color: #303133;
}

.template-format code {
  color: #e83e8c;
  background: #fff;
  padding: 2px 6px;
  border-radius: 2px;
}

.template-example {
  font-size: 12px;
}

.template-example strong {
  color: #303133;
  display: block;
  margin-bottom: 4px;
}

.template-example pre {
  margin: 0;
  padding: 8px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 3px;
  overflow-x: auto;
}

/* 表单字段配置说明样式 */
.config-section {
  margin-bottom: 16px;
}

.config-desc {
  color: #606266;
  font-size: 13px;
  margin-bottom: 12px;
  padding: 10px;
  background: #f9fafb;
  border-radius: 4px;
}

.config-item {
  padding: 10px;
  margin-bottom: 8px;
  background: #fafafa;
  border-radius: 4px;
  border-left: 3px solid #67c23a;
}

.config-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.config-name {
  font-family: "Consolas", "Monaco", monospace;
  font-size: 12px;
  font-weight: 600;
  color: #67c23a;
  background: #fff;
  padding: 2px 6px;
  border-radius: 2px;
}

.config-type {
  font-size: 11px;
  color: #909399;
  margin-bottom: 4px;
}

.config-type code {
  color: #303133;
  background: #fff;
  padding: 2px 4px;
  border-radius: 2px;
}

.config-desc-text {
  font-size: 12px;
  color: #606266;
  margin-bottom: 6px;
  line-height: 1.4;
}

.config-example {
  font-size: 11px;
  color: #909399;
}

.config-example code {
  color: #409eff;
  background: #ecf5ff;
  padding: 2px 4px;
  border-radius: 2px;
}

/* 动画 */
.expand-enter-active,
.expand-leave-active {
  transition: all 0.3s ease;
}

.expand-enter-from,
.expand-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
