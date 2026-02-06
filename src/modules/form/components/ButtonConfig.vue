<template>
  <div>
    <el-form
      :model="modelValue"
      label-width="120px"
    >
      <el-form-item label="新增按钮">
        <el-switch v-model="modelValue.hasAddButton" />
      </el-form-item>
      <el-form-item label="删除按钮">
        <el-switch v-model="modelValue.hasDeleteButton" />
      </el-form-item>
      <el-form-item label="导入按钮">
        <el-switch v-model="modelValue.hasImportButton" />
      </el-form-item>
      <el-form-item
        v-if="modelValue.hasImportButton"
        label="导入接口"
      >
        <el-input
          v-model="modelValue.importApi"
          placeholder="例如：/api/import"
        />
      </el-form-item>
      <el-form-item label="顶部按钮插槽">
        <el-switch v-model="modelValue.hasToolbarSlot" />
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
defineProps({
  modelValue: {
    type: Object,
    required: true
  }
})
</script>
