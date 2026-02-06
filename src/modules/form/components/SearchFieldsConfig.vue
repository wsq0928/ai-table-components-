<template>
  <div>
    <!-- 检索条件插槽配置 -->
    <el-form
      :model="modelValue"
      label-width="120px"
      size="small"
      style="margin-bottom: 16px; padding: 12px; background: #f5f7fa; border-radius: 4px;"
    >
      <el-form-item label="检索条件插槽">
        <el-switch v-model="modelValue.hasSearchSlot" />
      </el-form-item>
    </el-form>

    <!-- 检索字段列表 -->
    <div
      v-for="(field, index) in modelValue.searchFields"
      :key="index"
      style="margin-bottom: 12px;"
    >
      <el-card shadow="hover">
        <el-form
          :model="field"
          label-width="100px"
          size="small"
        >
          <el-form-item label="字段名">
            <el-input
              v-model="field.prop"
              placeholder="例如：name"
            />
          </el-form-item>
          <el-form-item label="标签">
            <el-input
              v-model="field.label"
              placeholder="例如：名称"
            />
          </el-form-item>
          <el-form-item label="类型">
            <el-select v-model="field.type">
              <el-option
                label="输入框"
                value="input"
              />
              <el-option
                label="数字输入"
                value="number"
              />
              <el-option
                label="下拉选择"
                value="select"
              />
              <el-option
                label="下拉多选"
                value="select-multiple"
              />
              <el-option
                label="单个日期"
                value="date"
              />
              <el-option
                label="日期范围"
                value="date-range"
              />
              <el-option
                label="标签输入"
                value="tag-input"
              />
            </el-select>
          </el-form-item>
          <template
            v-if="field.type === 'select' || field.type === 'select-multiple'"
          >
            <el-form-item label="选项配置">
              <el-button
                type="primary"
                size="small"
                @click="addSearchOption(index)"
              >添加选项</el-button>
            </el-form-item>
            <div
              v-for="(option, optionIndex) in field.options"
              :key="optionIndex"
              style="margin-left: 20px; margin-bottom: 10px; padding: 10px; border: 1px solid #eee; border-radius: 4px;"
            >
              <el-form
                :model="option"
                label-width="60px"
                size="small"
                style="display: flex; align-items: center; gap: 10px;"
              >
                <el-form-item
                  label="标签"
                  style="margin-bottom: 0;"
                >
                  <el-input
                    v-model="option.label"
                    placeholder="例如：启用"
                    style="width: 120px;"
                  />
                </el-form-item>
                <el-form-item
                  label="值"
                  style="margin-bottom: 0;"
                >
                  <el-input
                    v-model="option.value"
                    placeholder="例如：1"
                    style="width: 120px;"
                  />
                </el-form-item>
                <el-button
                  type="danger"
                  size="small"
                  @click="removeSearchOption(index, optionIndex)"
                >删除</el-button>
              </el-form>
            </div>
          </template>
          <el-button
            type="danger"
            size="small"
            @click="removeSearchField(index)"
          >删除</el-button>
        </el-form>
        </el-card>
      </div>

    <!-- 添加按钮放在最下面 -->
    <div style="margin-top: 12px; text-align: center;">
      <el-button
        type="primary"
        size="small"
        @click="addSearchField"
      >+ 添加检索条件</el-button>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})

const addSearchField = () => {
  props.modelValue.searchFields.push({
    prop: "",
    label: "",
    type: "input",
    options: []
  })
}

const removeSearchField = (index) => {
  props.modelValue.searchFields.splice(index, 1)
}

const addSearchOption = (fieldIndex) => {
  if (!props.modelValue.searchFields[fieldIndex].options) {
    props.modelValue.searchFields[fieldIndex].options = []
  }
  props.modelValue.searchFields[fieldIndex].options.push({
    label: "",
    value: ""
  })
}

const removeSearchOption = (fieldIndex, optionIndex) => {
  props.modelValue.searchFields[fieldIndex].options.splice(optionIndex, 1)
}
</script>
