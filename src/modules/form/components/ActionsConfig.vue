<template>
  <div>
    <el-form
      :model="modelValue"
      label-width="120px"
    >
      <el-form-item label="是否需要操作列">
        <el-switch v-model="modelValue.hasRowActions" />
      </el-form-item>
      <template v-if="modelValue.hasRowActions">
        <el-form-item label="操作列宽度">
          <el-input-number
            v-model="modelValue.rowActionsWidth"
            :min="100"
            :max="500"
            placeholder="自动计算"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="操作列固定">
          <el-select
            v-model="modelValue.rowActionsFixed"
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
        <el-form-item label="详情按钮">
          <el-switch v-model="modelValue.hasDetailAction" />
        </el-form-item>
        <el-form-item label="编辑按钮">
          <el-switch v-model="modelValue.hasEditAction" />
        </el-form-item>

        <!-- 操作按钮列表 -->
        <div
          v-for="(action, index) in modelValue.rowActions"
          :key="index"
          style="margin-bottom: 12px;"
        >
          <el-card shadow="hover">
            <el-form
              :model="action"
              label-width="100px"
              size="small"
            >
              <el-form-item label="按钮标识">
                <el-input
                  v-model="action.key"
                  placeholder="例如：edit"
                />
              </el-form-item>
              <el-form-item label="按钮文字">
                <el-input
                  v-model="action.label"
                  placeholder="例如：编辑"
                />
              </el-form-item>
              <el-form-item label="按钮类型">
                <el-select v-model="action.type">
                  <el-option
                    label="主要"
                    value="primary"
                  />
                  <el-option
                    label="成功"
                    value="success"
                  />
                  <el-option
                    label="信息"
                    value="info"
                  />
                  <el-option
                    label="警告"
                    value="warning"
                  />
                  <el-option
                    label="危险"
                    value="danger"
                  />
                </el-select>
              </el-form-item>
              <el-button
                type="danger"
                size="small"
                @click="removeRowAction(index)"
              >删除</el-button>
            </el-form>
          </el-card>
        </div>

        <!-- 添加按钮放在最下面 -->
        <div style="margin-top: 12px; text-align: center;">
          <el-button
            type="primary"
            size="small"
            @click="addRowAction"
          >+ 添加操作按钮</el-button>
        </div>
      </template>
    </el-form>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})

const addRowAction = () => {
  props.modelValue.rowActions.push({ key: "", label: "", type: "primary" })
}

const removeRowAction = (index) => {
  props.modelValue.rowActions.splice(index, 1)
}
</script>
