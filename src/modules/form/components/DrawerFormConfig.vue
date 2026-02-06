<template>
  <div>
    <el-form
      :model="modelValue"
      label-width="120px"
    >
      <el-form-item label="是否需要抽屉表单">
        <el-switch v-model="modelValue.hasDrawerForm" />
      </el-form-item>
    </el-form>
    
    <template v-if="modelValue.hasDrawerForm">
      <!-- 表单字段列表 -->
      <div
        v-for="(field, index) in modelValue.drawerFormFields"
        :key="index"
        style="margin-bottom: 12px;"
      >
        <el-card shadow="hover">
          <el-form
            :model="field"
            label-width="100px"
            size="small"
          >
            <el-form-item label="属性名">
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
            <el-form-item label="控件类型">
              <el-select v-model="field.type">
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
            <el-form-item label="占位符">
              <el-input
                v-model="field.placeholder"
                placeholder="可选"
              />
            </el-form-item>
            <el-form-item label="是否必填">
              <el-switch v-model="field.required" />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'input' || field.type === 'textarea' || field.type === 'composite-input'"
              label="最大长度"
            >
              <el-input-number
                v-model="field.maxlength"
                :min="1"
                :max="10000"
                placeholder="无限制"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'input-number'"
              label="最小值"
            >
              <el-input-number
                v-model="field.min"
                placeholder="无限制"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'input-number'"
              label="最大值"
            >
              <el-input-number
                v-model="field.max"
                placeholder="无限制"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'input'"
              label="内置校验"
            >
              <el-select v-model="field.validator">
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
            <template
              v-if="(field.type === 'select' || field.type === 'select-multiple' || field.type === 'radio' || field.type === 'checkbox')"
            >
              <el-form-item label="选项配置">
                <el-button
                  type="primary"
                  size="small"
                  @click="addFormFieldOption(index)"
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
                    @click="removeFormFieldOption(index, optionIndex)"
                  >删除</el-button>
                </el-form>
              </div>
            </template>
            <el-form-item
              v-if="field.type === 'input' && !field.validator"
              label="自定义校验"
            >
              <el-input
                v-model="field.pattern"
                placeholder="正则表达式"
              />
              <el-input
                v-if="field.pattern"
                v-model="field.patternMessage"
                placeholder="校验失败提示信息"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'switch'"
              label="激活文本"
            >
              <el-input
                v-model="field.activeText"
                placeholder="例如：启用"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'switch'"
              label="未激活文本"
            >
              <el-input
                v-model="field.inactiveText"
                placeholder="例如：禁用"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'composite-input'"
              label="前缀文本"
            >
              <el-input
                v-model="field.prependText"
                placeholder="例如：http://"
              />
            </el-form-item>
            <el-form-item
              v-if="field.type === 'composite-input'"
              label="后缀文本"
            >
              <el-input
                v-model="field.appendText"
                placeholder="例如：.com"
              />
            </el-form-item>
            <el-button
              type="danger"
              size="small"
              @click="removeFormField(index)"
            >删除</el-button>
          </el-form>
          </el-card>
        </div>

      <!-- 添加按钮放在最下面 -->
      <div style="margin-top: 12px; text-align: center;">
        <el-button
          type="primary"
          size="small"
          @click="addFormField"
        >+ 添加表单字段</el-button>
      </div>
    </template>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})

const addFormField = () => {
  props.modelValue.drawerFormFields.push({
    prop: "",
    label: "",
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
  })
}

const removeFormField = (index) => {
  props.modelValue.drawerFormFields.splice(index, 1)
}

const addFormFieldOption = (fieldIndex) => {
  if (!props.modelValue.drawerFormFields[fieldIndex].options) {
    props.modelValue.drawerFormFields[fieldIndex].options = []
  }
  props.modelValue.drawerFormFields[fieldIndex].options.push({
    label: "",
    value: ""
  })
}

const removeFormFieldOption = (fieldIndex, optionIndex) => {
  props.modelValue.drawerFormFields[fieldIndex].options.splice(optionIndex, 1)
}
</script>
