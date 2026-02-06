<template>
  <el-drawer
    v-model="visible"
    title="生成的代码"
    size="70%"
    direction="rtl"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="drawer-content">
      <div class="code-actions">
        <el-button
          type="primary"
          size="default"
          @click="copyCode"
        >
          <el-icon><DocumentCopy /></el-icon>
          复制代码
        </el-button>
        <el-button
          type="success"
          size="default"
          @click="downloadCode"
        >
          <el-icon><Download /></el-icon>
          下载文件
        </el-button>
      </div>
      <pre class="code-preview"><code>{{ generatedCode }}</code></pre>
    </div>
  </el-drawer>
</template>

<script setup>
import { computed } from 'vue'
import { ElMessage } from 'element-plus'
import { DocumentCopy, Download } from '@element-plus/icons-vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  generatedCode: {
    type: String,
    default: ''
  },
  pageName: {
    type: String,
    default: '列表页面'
  }
})

const emit = defineEmits(['update:modelValue'])

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

// 复制代码
const copyCode = () => {
  navigator.clipboard.writeText(props.generatedCode)
  ElMessage.success('代码已复制到剪贴板')
}

// 下载代码
const downloadCode = () => {
  const blob = new Blob([props.generatedCode], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = props.pageName.replace(/\s+/g, '-') + '.vue'
  a.click()
  URL.revokeObjectURL(url)
  ElMessage.success('文件下载成功')
}

const handleClose = () => {
  visible.value = false
}
</script>

<style scoped>
.drawer-content {
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 20px 20px 20px;
}

.code-actions {
  margin-bottom: 16px;
  display: flex;
  gap: 12px;
}

.code-preview {
  flex: 1;
  background-color: #282c34;
  color: #abb2bf;
  padding: 20px;
  border-radius: 6px;
  overflow: auto;
  font-size: 13px;
  line-height: 1.6;
  margin: 0;
  font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
}

.code-preview code {
  font-family: inherit;
}
</style>
