<template>
  <div class="fields-config">
    <!-- 顶部工具栏 -->
    <div class="toolbar">
      <div
        class="toolbar-left"
        style="display: flex;"
      >
        <el-tag
          type="info"
          size="large"
        >
          {{ modelValue.fields.length }} 个字段
        </el-tag>
        <span
          style="color: #909399; font-size: 13px; margin-left: 10px;">快速筛选：</span>
        <el-checkbox-group
          v-model="sceneFilter"
          size="small"
        >
          <el-checkbox-button label="list">列表</el-checkbox-button>
          <el-checkbox-button label="form">表单</el-checkbox-button>
          <el-checkbox-button label="detail">详情</el-checkbox-button>
        </el-checkbox-group>
      </div>

    </div>

    <!-- 表格功能配置 -->
    <el-card
      shadow="never"
      style="margin-bottom: 16px;"
    >
      <template #header>
        <span style="font-weight: 600;">📋 列表功能配置</span>
      </template>
      <el-form
        :model="modelValue"
        label-width="100px"
        size="small"
      >
        <el-row :gutter="20">
          <el-col :span="8">
            <el-form-item label="列表多选">
              <el-switch v-model="modelValue.hasSelection" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="拖拽排序">
              <el-switch v-model="modelValue.draggable" />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item label="展开行">
              <el-switch v-model="modelValue.expandable" />
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
    </el-card>

    <!-- 字段列表 -->
    <div
      v-for="(field, index) in filteredFields"
      :key="index"
      style="margin-bottom: 16px;"
    >
      <el-card
        shadow="hover"
        class="field-card"
      >
        <template #header>
          <div class="field-card-header">
            <div class="field-info">
              <el-tag
                type="primary"
                size="small"
              >字段 {{ getRealIndex(field) + 1 }}</el-tag>
              <span class="field-name">{{ field.prop || '未命名' }}</span>
              <span class="field-label">{{ field.label || '无标签' }}</span>
            </div>
            <div class="field-actions">
              <el-button
                size="small"
                :icon="field._expanded ? 'ArrowUp' : 'ArrowDown'"
                @click="toggleExpand(field)"
              >
                {{ field._expanded ? '收起' : '展开' }}
              </el-button>
              <el-button
                size="small"
                @click="moveField(getRealIndex(field), -1)"
                :disabled="getRealIndex(field) === 0"
              >
                ↑
              </el-button>
              <el-button
                size="small"
                @click="moveField(getRealIndex(field), 1)"
                :disabled="getRealIndex(field) === modelValue.fields.length - 1"
              >
                ↓
              </el-button>
              <el-button
                type="danger"
                size="small"
                @click="removeField(getRealIndex(field))"
              >
                删除
              </el-button>
            </div>
          </div>
        </template>

        <!-- 基础信息 -->
        <el-form
          :model="field"
          label-width="100px"
          size="small"
        >
          <el-row
            :gutter="20"
            align="middle"
          >
            <el-col :span="7">
              <el-form-item
                label="字段名"
                label-width="80px"
              >
                <el-input
                  v-model="field.prop"
                  placeholder="例如：name"
                  size="default"
                />
              </el-form-item>
            </el-col>
            <el-col :span="7">
              <el-form-item
                label="显示标签"
                label-width="80px"
              >
                <el-input
                  v-model="field.label"
                  placeholder="例如：姓名"
                  size="default"
                />
              </el-form-item>
            </el-col>
            <el-col :span="10">
              <el-form-item
                label="适用场景"
                label-width="80px"
              >
                <el-checkbox-group
                  v-model="field.scenes"
                  size="default"
                >
                  <el-checkbox
                    label="list"
                    border
                  >列表</el-checkbox>
                  <el-checkbox
                    label="form"
                    border
                  >表单</el-checkbox>
                  <el-checkbox
                    label="detail"
                    border
                  >详情</el-checkbox>
                </el-checkbox-group>
              </el-form-item>
            </el-col>
          </el-row>

          <!-- 详细配置（折叠区域） -->
          <div
            v-show="field._expanded"
            class="field-details"
          >
            <el-divider content-position="left">详细配置</el-divider>

            <!-- 列表配置 -->
            <div
              v-if="field.scenes.includes('list')"
              class="config-section"
            >
              <div class="section-title">📊 列表配置</div>
              <el-row :gutter="20">
                <el-col :span="6">
                  <el-form-item label="列宽">
                    <el-input-number
                      v-model="field.table.width"
                      :min="0"
                      :max="500"
                      placeholder="自适应"
                      controls-position="right"
                      style="width: 100%;"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="最小宽度">
                    <el-input-number
                      v-model="field.table.minWidth"
                      :min="0"
                      :max="500"
                      controls-position="right"
                      style="width: 100%;"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="对齐方式">
                    <el-select
                      v-model="field.table.align"
                      style="width: 100%;"
                    >
                      <el-option
                        label="左对齐"
                        value="left"
                      />
                      <el-option
                        label="居中"
                        value="center"
                      />
                      <el-option
                        label="右对齐"
                        value="right"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="6">
                  <el-form-item label="固定列">
                    <el-select
                      v-model="field.table.fixed"
                      clearable
                      placeholder="不固定"
                      style="width: 100%;"
                    >
                      <el-option
                        label="左侧"
                        value="left"
                      />
                      <el-option
                        label="右侧"
                        value="right"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="可排序">
                    <el-switch v-model="field.table.sortable" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="多标签提示">
                    <el-switch v-model="field.table.multiTooltips" />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="使用插槽">
                    <el-switch v-model="field.table.useSlot" />
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row
                v-if="field.table.useSlot"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="插槽名称">
                    <el-input
                      v-model="field.table.slotName"
                      placeholder="例如：name"
                    />
                  </el-form-item>
                </el-col>
              </el-row>

              <!-- 枚举配置 -->
              <el-form-item label="是否枚举">
                <el-switch v-model="field.table.useDict" />
              </el-form-item>
              <template v-if="field.table.useDict">
                <el-form-item>
                  <el-button
                    type="primary"
                    size="small"
                    @click="addDictItem(field)"
                  >添加枚举项</el-button>
                </el-form-item>
                <div
                  v-for="(dictItem, dictIndex) in field.table.dictItems"
                  :key="dictIndex"
                  style="margin-left: 20px; margin-bottom: 10px; padding: 10px; border: 1px solid #eee; border-radius: 4px; background: #fafafa;"
                >
                  <el-row
                    :gutter="10"
                    align="middle"
                  >
                    <el-col :span="6">
                      <el-input
                        v-model="dictItem.label"
                        placeholder="标签"
                        size="small"
                      />
                    </el-col>
                    <el-col :span="6">
                      <el-input
                        v-model="dictItem.value"
                        placeholder="值"
                        size="small"
                      />
                    </el-col>
                    <el-col :span="6">
                      <el-select
                        v-model="dictItem.type"
                        placeholder="类型"
                        size="small"
                        style="width: 100%;"
                      >
                        <el-option
                          label="primary"
                          value="primary"
                        />
                        <el-option
                          label="success"
                          value="success"
                        />
                        <el-option
                          label="info"
                          value="info"
                        />
                        <el-option
                          label="warning"
                          value="warning"
                        />
                        <el-option
                          label="danger"
                          value="danger"
                        />
                      </el-select>
                    </el-col>
                    <el-col :span="6">
                      <el-button
                        type="danger"
                        size="small"
                        @click="removeDictItem(field, dictIndex)"
                      >删除</el-button>
                    </el-col>
                  </el-row>
                </div>
              </template>
            </div>

            <!-- 表单配置 -->
            <div
              v-if="field.scenes.includes('form')"
              class="config-section"
            >
              <div class="section-title">📝 表单配置</div>
              <el-row :gutter="20">
                <el-col :span="8">
                  <el-form-item label="控件类型">
                    <el-select
                      v-model="field.form.type"
                      style="width: 100%;"
                    >
                      <el-option
                        label="单行文本"
                        value="input"
                      />
                      <el-option
                        label="多行文本"
                        value="textarea"
                      />
                      <el-option
                        label="数字输入"
                        value="input-number"
                      />
                      <el-option
                        label="下拉单选"
                        value="select"
                      />
                      <el-option
                        label="下拉多选"
                        value="select-multiple"
                      />
                      <el-option
                        label="单选框组"
                        value="radio"
                      />
                      <el-option
                        label="多选框组"
                        value="checkbox"
                      />
                      <el-option
                        label="日期选择"
                        value="date-picker"
                      />
                      <el-option
                        label="时间选择"
                        value="time-picker"
                      />
                      <el-option
                        label="日期时间"
                        value="datetime-picker"
                      />
                      <el-option
                        label="级联选择"
                        value="cascader"
                      />
                      <el-option
                        label="树形选择"
                        value="tree-select"
                      />
                      <el-option
                        label="穿梭框"
                        value="transfer"
                      />
                      <el-option
                        label="文件上传"
                        value="upload"
                      />
                      <el-option
                        label="开关"
                        value="switch"
                      />
                      <el-option
                        label="复合输入"
                        value="composite-input"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="占位符">
                    <el-input
                      v-model="field.form.placeholder"
                      placeholder="可选"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="是否必填">
                    <el-switch v-model="field.form.required" />
                  </el-form-item>
                </el-col>
              </el-row>

              <!-- 根据类型显示不同的配置项 -->
              <el-row
                v-if="['input', 'textarea', 'composite-input'].includes(field.form.type)"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="最大长度">
                    <el-input-number
                      v-model="field.form.maxlength"
                      :min="1"
                      :max="10000"
                      style="width: 100%;"
                    />
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row
                v-if="field.form.type === 'input-number'"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="最小值">
                    <el-input-number
                      v-model="field.form.min"
                      style="width: 100%;"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="最大值">
                    <el-input-number
                      v-model="field.form.max"
                      style="width: 100%;"
                    />
                  </el-form-item>
                </el-col>
              </el-row>

              <el-row
                v-if="field.form.type === 'input'"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="内置校验">
                    <el-select
                      v-model="field.form.validator"
                      clearable
                      style="width: 100%;"
                    >
                      <el-option
                        label="无"
                        value=""
                      />
                      <el-option
                        label="名称"
                        value="name"
                      />
                      <el-option
                        label="IP地址"
                        value="ip"
                      />
                      <el-option
                        label="MAC地址"
                        value="mac"
                      />
                      <el-option
                        label="手机号"
                        value="phone"
                      />
                      <el-option
                        label="路径"
                        value="path"
                      />
                    </el-select>
                  </el-form-item>
                </el-col>
              </el-row>

              <!-- 选项配置 -->
              <template
                v-if="['select', 'select-multiple', 'radio', 'checkbox'].includes(field.form.type)"
              >
                <el-form-item>
                  <el-button
                    type="primary"
                    size="small"
                    @click="addFormOption(field)"
                  >添加选项</el-button>
                </el-form-item>
                <div
                  v-for="(option, optionIndex) in field.form.options"
                  :key="optionIndex"
                  style="margin-left: 20px; margin-bottom: 10px; padding: 10px; border: 1px solid #eee; border-radius: 4px; background: #fafafa;"
                >
                  <el-row
                    :gutter="10"
                    align="middle"
                  >
                    <el-col :span="10">
                      <el-input
                        v-model="option.label"
                        placeholder="标签"
                        size="small"
                      />
                    </el-col>
                    <el-col :span="10">
                      <el-input
                        v-model="option.value"
                        placeholder="值"
                        size="small"
                      />
                    </el-col>
                    <el-col :span="4">
                      <el-button
                        type="danger"
                        size="small"
                        @click="removeFormOption(field, optionIndex)"
                      >删除</el-button>
                    </el-col>
                  </el-row>
                </div>
              </template>

              <!-- Switch 特殊配置 -->
              <el-row
                v-if="field.form.type === 'switch'"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="激活文本">
                    <el-input
                      v-model="field.form.activeText"
                      placeholder="例如：启用"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="未激活文本">
                    <el-input
                      v-model="field.form.inactiveText"
                      placeholder="例如：禁用"
                    />
                  </el-form-item>
                </el-col>
              </el-row>

              <!-- 复合输入特殊配置 -->
              <el-row
                v-if="field.form.type === 'composite-input'"
                :gutter="20"
              >
                <el-col :span="12">
                  <el-form-item label="前缀文本">
                    <el-input
                      v-model="field.form.prependText"
                      placeholder="例如：http://"
                    />
                  </el-form-item>
                </el-col>
                <el-col :span="12">
                  <el-form-item label="后缀文本">
                    <el-input
                      v-model="field.form.appendText"
                      placeholder="例如：.com"
                    />
                  </el-form-item>
                </el-col>
              </el-row>
            </div>

            <!-- 详情配置 -->
            <div
              v-if="field.scenes.includes('detail')"
              class="config-section"
            >
              <div class="section-title">👁️ 详情配置</div>
              <el-alert
                type="info"
                :closable="false"
                style="margin-bottom: 12px;"
              >
                详情页默认使用字段的基本信息（prop、label）进行展示，暂无额外配置项
              </el-alert>
            </div>
          </div>
        </el-form>
      </el-card>
    </div>

    <!-- 空状态 -->
    <el-empty
      v-if="filteredFields.length === 0"
      description="暂无字段，请添加字段"
    />

    <!-- 底部添加按钮 -->
    <div class="add-field-footer">
      <el-button
        type="primary"
        size="large"
        @click="addField"
        style="width: 100%;"
      >
        + 添加字段
      </el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})

// 场景筛选
const sceneFilter = ref([])

// 筛选后的字段
const filteredFields = computed(() => {
  if (sceneFilter.value.length === 0) {
    return props.modelValue.fields
  }
  return props.modelValue.fields.filter(field => {
    return sceneFilter.value.some(scene => field.scenes.includes(scene))
  })
})

// 获取字段在原数组中的真实索引
const getRealIndex = (field) => {
  return props.modelValue.fields.indexOf(field)
}

// 添加字段
const addField = () => {
  props.modelValue.fields.push({
    prop: "",
    label: "",
    scenes: ["list"], // 默认只勾选列表
    _expanded: true, // 新增字段默认展开

    // 列表配置
    table: {
      width: 150,
      minWidth: null,
      align: "left",
      fixed: null,
      sortable: false,
      multiTooltips: false,
      useDict: false,
      dictItems: [],
      useSlot: false,
      slotName: ""
    },

    // 表单配置
    form: {
      type: "input",
      placeholder: "",
      required: false,
      maxlength: null,
      min: null,
      max: null,
      validator: "",
      options: [],
      pattern: "",
      patternMessage: "",
      activeText: "",
      inactiveText: "",
      prependText: "",
      appendText: ""
    },

    // 详情配置
    detail: {}
  })
}

// 删除字段
const removeField = (index) => {
  props.modelValue.fields.splice(index, 1)
}

// 移动字段
const moveField = (index, direction) => {
  const newIndex = index + direction
  if (newIndex < 0 || newIndex >= props.modelValue.fields.length) return

  const temp = props.modelValue.fields[index]
  props.modelValue.fields[index] = props.modelValue.fields[newIndex]
  props.modelValue.fields[newIndex] = temp
}

// 切换展开/收起
const toggleExpand = (field) => {
  field._expanded = !field._expanded
}

// 添加枚举项
const addDictItem = (field) => {
  if (!field.table.dictItems) {
    field.table.dictItems = []
  }
  field.table.dictItems.push({
    label: "",
    value: "",
    type: "primary"
  })
}

// 删除枚举项
const removeDictItem = (field, index) => {
  field.table.dictItems.splice(index, 1)
}

// 添加表单选项
const addFormOption = (field) => {
  if (!field.form.options) {
    field.form.options = []
  }
  field.form.options.push({
    label: "",
    value: ""
  })
}

// 删除表单选项
const removeFormOption = (field, index) => {
  field.form.options.splice(index, 1)
}
</script>

<style scoped>
.fields-config {
  padding: 0;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 20px;
  background: #fff;
  border: 1px solid #e4e7ed;
  border-radius: 6px;
  margin-bottom: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.04);
}

.toolbar-info {
  display: flex;
  align-items: center;
}

.field-count {
  font-size: 15px;
  color: #303133;
  font-weight: 600;
}

.toolbar-filter {
  display: flex;
  align-items: center;
  gap: 12px;
}

.filter-label {
  font-size: 14px;
  color: #606266;
}

.toolbar-filter :deep(.el-checkbox-button__inner) {
  padding: 8px 16px;
  border-radius: 4px;
}

.add-field-footer {
  margin-top: 20px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 6px;
  text-align: center;
}

.field-card {
  transition: all 0.3s;
  border-radius: 8px;
  overflow: hidden;
}

.field-card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
  transform: translateY(-2px);
}

.field-card :deep(.el-card__header) {
  background: linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%);
  border-bottom: 2px solid #e4e7ed;
}

.field-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.field-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.field-name {
  font-weight: 600;
  color: #409eff;
  font-size: 15px;
  font-family: "Consolas", "Monaco", monospace;
}

.field-label {
  color: #606266;
  font-size: 14px;
  font-weight: 500;
}

.field-actions {
  display: flex;
  gap: 8px;
}

/* 统一表单项样式 */
.field-card :deep(.el-form-item) {
  margin-bottom: 18px;
}

.field-card :deep(.el-form-item__label) {
  font-weight: 500;
  color: #606266;
  height: 32px;
  line-height: 32px;
}

.field-card :deep(.el-input),
.field-card :deep(.el-select),
.field-card :deep(.el-input-number) {
  width: 100%;
}

.field-card :deep(.el-input__inner),
.field-card :deep(.el-input__wrapper) {
  height: 36px;
  line-height: 36px;
}

.field-card :deep(.el-checkbox) {
  height: 36px;
  line-height: 36px;
  margin-right: 12px;
}

.field-card :deep(.el-checkbox.is-bordered) {
  padding: 6px 15px;
  border-radius: 6px;
}

.field-details {
  margin-top: 16px;
}

.config-section {
  padding: 16px;
  background: #fafafa;
  border-radius: 4px;
  margin-bottom: 16px;
}

.section-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
  padding-bottom: 8px;
  border-bottom: 2px solid #409eff;
}
</style>
