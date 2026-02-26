<template>
  <div class="fields-config">
    <!-- 顶部工具栏 -->
    <div class="toolbar">
      <div class="toolbar-left">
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
          <el-checkbox-button label="search">检索</el-checkbox-button>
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
      ref="fieldListRef"
      class="field-list"
    >
      <div
        v-for="(field, index) in filteredFields"
        :key="field._uid || index"
        class="field-item"
        :data-index="getRealIndex(field)"
      >
        <el-card
          shadow="hover"
          class="field-card"
        >
          <template #header>
            <div class="field-card-header">
              <div class="field-info">
                <span
                  class="drag-handle"
                  title="拖拽排序"
                >⋮⋮</span>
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
                  type="info"
                  size="small"
                  @click="duplicateField(getRealIndex(field))"
                >
                  复制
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
                      label="search"
                      border
                    >检索</el-checkbox>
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
        style="width: 48%; margin-right: 4%;"
      >
        + 添加空白字段
      </el-button>
      <el-button
        type="success"
        size="large"
        @click="showTemplateDialog = true"
      >
        从模板添加
      </el-button>
    </div>

    <!-- 字段模板选择对话框 -->
    <el-dialog
      v-model="showTemplateDialog"
      title="选择字段模板"
      width="800px"
      :close-on-click-modal="false"
    >
      <!-- 搜索框 -->
      <el-input
        v-model="templateSearchKeyword"
        placeholder="搜索字段模板（如：姓名、状态、时间）"
        clearable
        style="margin-bottom: 20px;"
        @input="handleTemplateSearch"
      >
        <template #prefix>
          <el-icon>
            <Search />
          </el-icon>
        </template>
      </el-input>

      <!-- 模板列表 -->
      <div class="template-list">
        <div
          v-for="(templates, category) in groupedTemplates"
          :key="category"
          class="template-category"
        >
          <div class="category-title">{{ category }}</div>
          <div class="template-items">
            <el-card
              v-for="template in templates"
              :key="template.id"
              shadow="hover"
              class="template-card"
              @click="addFieldFromTemplate(template)"
            >
              <div class="template-info">
                <span class="template-icon">{{ template.icon }}</span>
                <span class="template-name">{{ template.name }}</span>
              </div>
              <div class="template-meta">
                <el-tag
                  v-for="scene in template.config.scenes"
                  :key="scene"
                  size="small"
                  :type="scene === 'list' ? 'primary' : scene === 'form' ? 'success' : 'info'"
                >
                  {{ scene === 'list' ? '列表' : scene === 'form' ? '表单' : '详情' }}
                </el-tag>
              </div>
            </el-card>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <el-empty
        v-if="Object.keys(groupedTemplates).length === 0"
        description="未找到匹配的模板"
      />
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { Search } from '@element-plus/icons-vue'
import Sortable from 'sortablejs'
import { getTemplatesByCategory, getTemplateById, searchTemplates } from '../utils/fieldTemplates'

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

// 字段模板相关
const showTemplateDialog = ref(false)
const templateSearchKeyword = ref('')
const allTemplates = ref(getTemplatesByCategory())
const groupedTemplates = ref(allTemplates.value)

// 模板搜索
const handleTemplateSearch = () => {
  if (!templateSearchKeyword.value) {
    groupedTemplates.value = allTemplates.value
    return
  }

  const results = searchTemplates(templateSearchKeyword.value)
  const grouped = {}
  results.forEach(template => {
    if (!grouped[template.category]) {
      grouped[template.category] = []
    }
    grouped[template.category].push(template)
  })
  groupedTemplates.value = grouped
}

// 从模板添加字段
const addFieldFromTemplate = (template) => {
  const fieldConfig = JSON.parse(JSON.stringify(template.config))
  fieldConfig._uid = generateUid()
  fieldConfig._expanded = false // 从模板添加的字段默认收起
  props.modelValue.fields.push(fieldConfig)
  showTemplateDialog.value = false
  templateSearchKeyword.value = ''
  groupedTemplates.value = allTemplates.value
}

// 字段列表引用
const fieldListRef = ref(null)

// 初始化拖拽排序
const initDraggable = () => {
  nextTick(() => {
    if (!fieldListRef.value) return

    Sortable.create(fieldListRef.value, {
      animation: 200,
      handle: '.drag-handle',
      ghostClass: 'sortable-ghost',
      chosenClass: 'sortable-chosen',
      dragClass: 'sortable-drag',
      onEnd: (evt) => {
        const { oldIndex, newIndex } = evt
        if (oldIndex === newIndex) return

        // 重新排序 fields 数组
        const movedField = props.modelValue.fields[oldIndex]
        props.modelValue.fields.splice(oldIndex, 1)
        props.modelValue.fields.splice(newIndex, 0, movedField)
      }
    })
  })
}

// 组件挂载后初始化拖拽
onMounted(() => {
  initDraggable()
})

// 获取字段在原数组中的真实索引
const getRealIndex = (field) => {
  return props.modelValue.fields.indexOf(field)
}

// 生成唯一ID
const generateUid = () => {
  return Date.now() + Math.random().toString(36).substr(2, 9)
}

// 添加字段
const addField = () => {
  props.modelValue.fields.push({
    _uid: generateUid(), // 用于拖拽排序的唯一标识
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

    // 检索配置
    search: {
      type: "input",
      placeholder: "",
      options: []
    },

    // 详情配置
    detail: {}
  })
}

// 添加检索选项
const addSearchOption = (field) => {
  if (!field.search.options) {
    field.search.options = []
  }
  field.search.options.push({
    label: "",
    value: ""
  })
}

// 删除检索选项
const removeSearchOption = (field, index) => {
  field.search.options.splice(index, 1)
}

// 从表单选项复制到检索
const copyFormOptionsToSearch = (field) => {
  if (field.form.options && field.form.options.length > 0) {
    field.search.options = JSON.parse(JSON.stringify(field.form.options))
  }
}

// 删除字段
const removeField = (index) => {
  props.modelValue.fields.splice(index, 1)
}

// 复制字段
const duplicateField = (index) => {
  const originalField = props.modelValue.fields[index]
  const copiedField = JSON.parse(JSON.stringify(originalField))
  copiedField._uid = generateUid()
  copiedField._expanded = false
  copiedField.prop = originalField.prop ? originalField.prop + '_copy' : ''
  copiedField.label = originalField.label ? originalField.label + '(副本)' : ''

  // 在原字段后面插入
  props.modelValue.fields.splice(index + 1, 0, copiedField)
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

/* 模板对话框样式 */
.template-list {
  max-height: 500px;
  overflow-y: auto;
}

.template-category {
  margin-bottom: 24px;
}

.category-title {
  font-size: 15px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 12px;
  padding-left: 8px;
  border-left: 4px solid #409eff;
}

.template-items {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 12px;
}

.template-card {
  cursor: pointer;
  transition: all 0.3s;
  border-radius: 8px;
}

.template-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 6px 16px rgba(64, 158, 255, 0.3);
  border-color: #409eff;
}

.template-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.template-icon {
  font-size: 24px;
}

.template-name {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

.template-meta {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}

/* 拖拽相关样式 */
.field-list {
  position: relative;
}

.field-item {
  margin-bottom: 16px;
  transition: all 0.3s;
}

.drag-handle {
  cursor: move;
  font-size: 18px;
  color: #909399;
  margin-right: 8px;
  transition: color 0.3s;
  user-select: none;
}

.drag-handle:hover {
  color: #409eff;
}

.sortable-ghost {
  opacity: 0.4;
  background: #ecf5ff;
  border: 2px dashed #409eff;
}

.sortable-chosen {
  opacity: 1;
}

.sortable-drag {
  opacity: 0.8;
  transform: rotate(3deg);
}
</style>
