<template>
  <div>
    <!-- 表格功能配置 -->
    <el-form
      :model="modelValue"
      label-width="100px"
      size="small"
      style="margin-bottom: 20px; padding: 16px; background: #f5f7fa; border-radius: 4px;"
    >
      <el-form-item label="列表多选">
        <el-switch v-model="modelValue.hasSelection" />
      </el-form-item>
      <el-form-item label="拖拽排序">
        <el-switch v-model="modelValue.draggable" />
      </el-form-item>
      <el-form-item label="展开行">
        <el-switch v-model="modelValue.expandable" />
      </el-form-item>
    </el-form>

    <!-- 表头列表 -->
    <div
      v-for="(header, index) in modelValue.headers"
      :key="index"
      style="margin-bottom: 12px;"
    >
      <el-card shadow="hover">
        <el-form
          :model="header"
          label-width="100px"
          size="small"
        >
          <el-form-item label="字段名">
            <el-input
              v-model="header.prop"
              placeholder="例如：name"
            />
          </el-form-item>
          <el-form-item label="标签">
            <el-input
              v-model="header.label"
              placeholder="例如：名称"
            />
          </el-form-item>
          <el-form-item label="宽度">
            <el-input-number
              v-model="header.width"
              :min="0"
              :max="500"
              placeholder="0表示自适应"
            />
          </el-form-item>
          <el-form-item label="最小宽度">
            <el-input-number
              v-model="header.minWidth"
              :min="0"
              :max="500"
            />
          </el-form-item>
          <el-form-item label="对齐方式">
            <el-select v-model="header.align">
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
          <el-form-item label="固定列">
            <el-select
              v-model="header.fixed"
              clearable
              placeholder="不固定"
            >
              <el-option
                label="左侧固定"
                value="left"
              />
              <el-option
                label="右侧固定"
                value="right"
              />
            </el-select>
          </el-form-item>
          <el-form-item label="可排序">
            <el-switch v-model="header.sortable" />
          </el-form-item>
          <el-form-item label="提示框">
            <el-switch v-model="header.tooltip" />
          </el-form-item>
          <el-form-item label="多标签提示">
            <el-switch v-model="header.multiTooltips" />
          </el-form-item>
          <el-form-item label="是否枚举">
            <el-switch v-model="header.useDict" />
          </el-form-item>
          <template v-if="header.useDict">
            <el-form-item label="枚举配置">
              <el-button
                type="primary"
                size="small"
                @click="addDictItem(index)"
              >添加枚举项</el-button>
            </el-form-item>
            <div
              v-for="(dictItem, dictIndex) in header.dictItems"
              :key="dictIndex"
              style="margin-left: 20px; margin-bottom: 10px; padding: 10px; border: 1px solid #eee; border-radius: 4px;"
            >
              <el-form
                :model="dictItem"
                label-width="80px"
                size="small"
              >
                <el-form-item label="标签">
                  <el-input
                    v-model="dictItem.label"
                    placeholder="例如：启用"
                    style="width: 150px;"
                  />
                </el-form-item>
                <el-form-item label="值">
                  <el-input
                    v-model="dictItem.value"
                    placeholder="例如：1"
                    style="width: 150px;"
                  />
                </el-form-item>
                <el-form-item label="类型">
                  <el-select
                    v-model="dictItem.type"
                    style="width: 150px;"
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
                </el-form-item>
                <el-button
                  type="danger"
                  size="small"
                  @click="removeDictItem(index, dictIndex)"
                >删除</el-button>
              </el-form>
            </div>
          </template>
          <el-form-item label="使用插槽">
            <el-switch v-model="header.useSlot" />
          </el-form-item>
          <el-form-item
            v-if="header.useSlot"
            label="插槽名称"
          >
            <el-input
              v-model="header.slotName"
              placeholder="例如：name"
            />
          </el-form-item>
          <el-button
            type="danger"
            size="small"
            @click="removeHeader(index)"
          >删除</el-button>
        </el-form>
        </el-card>
      </div>

    <!-- 添加按钮放在最下面 -->
    <div style="margin-top: 12px; text-align: center;">
      <el-button
        type="primary"
        size="small"
        @click="addHeader"
      >+ 添加表头</el-button>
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

const addHeader = () => {
  props.modelValue.headers.push({
    prop: "",
    label: "",
    width: 150,
    minWidth: null,
    align: "left",
    fixed: null,
    sortable: false,
    tooltip: false,
    multiTooltips: false,
    useDict: false,
    dictItems: [],
    useSlot: false,
    slotName: ""
  })
}

const removeHeader = (index) => {
  props.modelValue.headers.splice(index, 1)
}

const addDictItem = (headerIndex) => {
  props.modelValue.headers[headerIndex].dictItems.push({
    label: "",
    value: "",
    type: "primary"
  })
}

const removeDictItem = (headerIndex, dictIndex) => {
  props.modelValue.headers[headerIndex].dictItems.splice(dictIndex, 1)
}
</script>
