<template>
  <div class="add-edit-page">
    <div class="page-header">
      <h2>新增/编辑开发示例</h2>
      <p>这是一个配置化通用新增/编辑抽屉表单组件的演示页面</p>
    </div>

    <div class="demo-actions">
      <!-- 新增按钮 -->
      <el-button
        type="primary"
        @click="openAddDrawer"
        icon="Plus"
      >
        新增用户
      </el-button>

      <!-- 编辑按钮 -->
      <el-button
        type="warning"
        @click="openEditDrawer"
        icon="Edit"
      >
        编辑用户
      </el-button>

      <!-- 查看数据按钮 -->
      <el-button
        type="info"
        @click="viewCurrentData"
        icon="View"
      >
        查看当前数据
      </el-button>

      <!-- 验证表单按钮 -->
      <el-button
        type="warning"
        @click="validateForm"
        icon="Check"
      >
        验证表单
      </el-button>
    </div>

    <!-- 当前数据展示 -->
    <div class="data-display">
      <el-card class="data-card">
        <template #header>
          <div class="card-header">
            <span>当前表单数据</span>
            <el-button
              style="font-size: 12px; padding: 3px 0"
              text
              type="primary"
              @click="clearData"
            >
              清空数据
            </el-button>
          </div>
        </template>
        <pre class="json-display">{{ JSON.stringify(formData, null, 2) }}</pre>
      </el-card>
    </div>

    <!-- 通用表单抽屉组件 -->
    <AddReuseDrawer
      v-model:visible="drawer.visible"
      :mode="drawer.mode"
      :form-config="formConfig"
      :form-data="formData"
      :title="drawer.title"
      :size="drawer.size"
      :direction="drawer.direction"
      :show-loading-on-submit="true"
      :on-confirm="handleSubmit"
      :on-cancel="handleCancel"
    >
      <!-- 带label的插槽示例 -->
      <template #urgency="{ formData, mode, config }">
        <el-form-item
          :label="config.label"
          prop="urgency"
        >
          <el-select
            v-model="formData.urgency"
            placeholder="请选择紧急程度"
            style="width: 100%"
          >
            <el-option
              label="低"
              value="low"
            />
            <el-option
              label="中"
              value="medium"
            />
            <el-option
              label="高"
              value="high"
            />
            <el-option
              label="紧急"
              value="urgent"
            />
          </el-select>
        </el-form-item>
      </template>

      <!-- 全行插槽示例 -->
      <template #entire="{ formData, mode, config }">
        测试一下全行
      </template>
    </AddReuseDrawer>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, Edit, View } from '@element-plus/icons-vue'
import AddReuseDrawer from './components/addReuse.vue'

// 抽屉控制（简化变量管理）
const drawer = reactive({
  visible: false,
  mode: 'add',
  title: '',
  size: '800px',
  direction: 'rtl'
})
const ceshi = ref([
  { key: 'user_read', label: '用户查看', disabled: false },
  { key: 'user_create', label: '用户创建', disabled: false },
  { key: 'user_update', label: '用户编辑', disabled: false },
  { key: 'user_delete', label: '用户删除', disabled: false },
  { key: 'role_manage', label: '角色管理', disabled: false },
  { key: 'system_config', label: '系统配置', disabled: false },
  { key: 'data_export', label: '数据导出', disabled: false },
  { key: 'report_view', label: '报表查看', disabled: false }
])
// 表单配置
const formConfig = ref([
  // 基础输入类
  {
    prop: 'name',
    label: '姓名',
    type: 'input',
    rules: 'name',
    placeholder: '请输入姓名',
    maxlength: 20,
    showWordLimit: true
  },
  {
    prop: 'phone',
    label: '手机号',
    type: 'input',
    rules: 'phone',
    placeholder: '请输入手机号'
  },
  {
    prop: 'email',
    label: '邮箱',
    type: 'composite-input',
    placeholder: '请输入邮箱',
    appendText: '@example.com'
  },
  {
    prop: 'ipAddress',
    label: 'IP地址',
    required: true,
    type: 'input',
    rules: 'ip',
    placeholder: '请输入IP地址'
  },
  {
    prop: 'macAddress',
    label: 'MAC地址',
    type: 'input',
    rules: 'mac',
    placeholder: '请输入MAC地址'
  },
  {
    prop: 'filePath',
    label: '文件路径',
    type: 'input',
    rules: 'path',
    placeholder: '请输入文件路径'
  },
  {
    prop: 'description',
    label: '描述',
    type: 'textarea',
    required: false,
    placeholder: '请输入描述',
    rows: 4,
    maxlength: 200,
    showWordLimit: true
  },
  {
    prop: 'age',
    label: '年龄',
    type: 'input-number',
    required: false,
    min: 1,
    max: 120,
    placeholder: '请输入年龄',
  },

  // 选择类
  {
    prop: 'gender',
    label: '性别',
    type: 'radio',
    required: true,
    options: [
      { label: '男', value: 1 },
      { label: '女', value: 2 }
    ]
  },
  {
    prop: 'department',
    label: '部门',
    type: 'select',
    required: true,
    placeholder: '请选择部门',
    options: [
      { label: '技术部', value: 'tech' },
      { label: '产品部', value: 'product' },
      { label: '设计部', value: 'design' },
      { label: '运营部', value: 'operation' }
    ]
  },
  {
    prop: 'skills',
    label: '技能',
    type: 'select-multiple',
    required: true,
    placeholder: '请选择技能',
    // 只有选择技术部时才显示
    show: (formData) => formData.department === 'tech' || formData.department === 'product',
    options: [
      { label: 'JavaScript', value: 'js' },
      { label: 'Vue', value: 'vue' },
      { label: 'React', value: 'react' },
      { label: 'Node.js', value: 'node' },
      { label: 'Python', value: 'python' }
    ]
  },
  {
    prop: 'hobbies',
    label: '爱好',
    type: 'checkbox',
    required: true,
    // 只有选择技术部时才显示
    show: (formData) => formData.department === 'tech',
    options: [
      { label: '阅读', value: 'reading' },
      { label: '运动', value: 'sports' },
      { label: '音乐', value: 'music' },
      { label: '旅行', value: 'travel' }
    ]
  },

  // 日期时间类
  {
    prop: 'birthday',
    label: '生日',
    type: 'date-picker',
    required: true,
    placeholder: '请选择生日',
    format: 'YYYY-MM-DD',
    valueFormat: 'YYYY-MM-DD',
    // 只有选择技术部时才显示
    show: (formData) => formData.department === 'tech',
  },
  {
    prop: 'workTime',
    label: '工作时间',
    type: 'time-picker',
    required: false,
    placeholder: '请选择工作时间',
    format: 'HH:mm',
    valueFormat: 'HH:mm',
  },
  {
    prop: 'createTime',
    label: '创建时间',
    type: 'datetime-picker',
    required: false,
    placeholder: '请选择创建时间',
  },

  // 级联选择
  {
    prop: 'region',
    label: '地区',
    type: 'cascader',
    required: false,
    placeholder: '请选择地区',
    options: [
      {
        value: 'zhejiang',
        label: '浙江',
        children: [
          { value: 'hangzhou', label: '杭州' },
          { value: 'ningbo', label: '宁波' }
        ]
      },
      {
        value: 'jiangsu',
        label: '江苏',
        children: [
          { value: 'nanjing', label: '南京' },
          { value: 'suzhou', label: '苏州' }
        ]
      }
    ]
  },

  // 状态类
  {
    prop: 'status',
    label: '状态',
    type: 'switch',
    required: false,
    activeText: '启用',
    inactiveText: '禁用'
  },

  // 树形选择
  {
    prop: 'organization',
    label: '组织架构',
    type: 'tree-select',
    required: false,
    placeholder: '请选择组织架构',
    multiple: true,
    filterable: true,
    checkStrictly: false,
    collapseTags: true,
    collapseTagsTooltip: true,
    treeData: [
      {
        value: '1',
        label: '总公司',
        children: [
          {
            value: '1-1',
            label: '技术部',
            children: [
              { value: '1-1-1', label: '前端组' },
              { value: '1-1-2', label: '后端组' },
              { value: '1-1-3', label: '测试组' }
            ]
          },
          {
            value: '1-2',
            label: '产品部',
            children: [
              { value: '1-2-1', label: '产品经理组' },
              { value: '1-2-2', label: '设计师组' }
            ]
          },
          { value: '1-3', label: '运营部' }
        ]
      },
      {
        value: '2',
        label: '分公司A',
        children: [
          { value: '2-1', label: '销售部' },
          { value: '2-2', label: '客服部' }
        ]
      }
    ]
  },

  // 穿梭框
  {
    prop: 'permissions',
    label: '权限设置',
    type: 'transfer',
    required: false,
    filterable: true,
    titles: ['可选权限', '已选权限'],
    buttonTexts: ['移除', '添加'],
    transferData: ceshi.value
  },

  // 文件上传
  {
    prop: 'attachments',
    label: '附件上传',
    type: 'upload',
    required: false,
    uploadProps: {
      action: '/api/upload',
      headers: { Authorization: 'Bearer token' },
      multiple: true,
      limit: 5,
      accept: '.jpg,.jpeg,.png,.pdf,.doc,.docx',
      drag: true,
      listType: 'picture-card',
      buttonText: '选择文件',
      showFileList: true
    }
  },

  // 带label的插槽示例
  {
    prop: 'urgency',
    label: '紧急程度',
    slot: true
  },

  // 全行插槽示例
  {
    prop: 'entire',
    entire: true
  }
])

// 表单数据
const formData = ref({
  name: '',
  phone: '',
  email: '',
  ipAddress: '',
  macAddress: '',
  filePath: '',
  description: '',
  age: null,
  gender: null,
  department: '',
  skills: [],
  hobbies: [],
  birthday: '',
  workTime: '',
  createTime: '',
  region: [],
  status: true,
  organization: [],
  permissions: [],
  attachments: [],
  urgency: ''
})

// 模拟数据
const mockUserData = {
  id: 1,
  name: '张三',
  phone: '13800138000',
  email: 'zhangsan',
  ipAddress: '192.168.1.1',
  macAddress: '00:11:22:33:44:55',
  filePath: '/usr/local/bin',
  description: '一个热爱技术的开发者，专注于前端开发和用户体验设计。',
  age: 25,
  gender: 1,
  department: 'tech',
  skills: ['js', 'vue', 'node'],
  hobbies: ['reading', 'sports'],
  birthday: '1999-01-01',
  workTime: '09:00',
  createTime: '2024-01-01 10:00:00',
  region: ['zhejiang', 'hangzhou'],
  status: true,
  organization: ['1-1-1', '1-2-1'],
  permissions: ['user_read', 'user_create', 'user_update', 'report_view'],
  attachments: [],
  urgency: 'medium'
}

// 打开新增抽屉
const openAddDrawer = () => {
  drawer.mode = 'add'
  drawer.title = '新增用户'
  // 重置表单数据
  resetFormData()
  drawer.visible = true
}

// 打开编辑抽屉
const openEditDrawer = () => {
  drawer.mode = 'edit'
  drawer.title = '编辑用户'
  // 回显数据
  Object.assign(formData.value, mockUserData)
  drawer.visible = true
}

// 查看当前数据
const viewCurrentData = () => {
  ElMessageBox.alert(
    `<pre>${JSON.stringify(formData.value, null, 2)}</pre>`,
    '当前表单数据',
    {
      dangerouslyUseHTMLString: true,
      confirmButtonText: '确定'
    }
  )
}

// 验证表单
const validateForm = () => {
  ElMessage.success('表单验证功能请在抽屉中测试')
}

// 显示附加信息
const showAdditionalInfo = () => {
  ElMessage.info('这是通过插槽添加的自定义功能！')
}

// 清空数据
const clearData = () => {
  resetFormData()
  ElMessage.success('数据已清空')
}

// 重置表单数据
const resetFormData = () => {
  Object.keys(formData.value).forEach(key => {
    if (Array.isArray(formData.value[key])) {
      formData.value[key] = []
    } else if (typeof formData.value[key] === 'boolean') {
      formData.value[key] = false
    } else if (typeof formData.value[key] === 'number') {
      formData.value[key] = 0
    } else {
      formData.value[key] = ''
    }
  })
  // 特殊处理一些默认值
  formData.value.status = true
}

// 提交处理
const handleSubmit = async (data) => {
  console.log('提交数据:', data)

  // 模拟API调用
  await new Promise(resolve => setTimeout(resolve, 1000))

  // 根据模式处理不同逻辑
  if (drawer.mode === 'add') {
    console.log('执行新增操作')
    ElMessage.success('用户新增成功！')
  } else {
    console.log('执行编辑操作')
    ElMessage.success('用户编辑成功！')
  }
}

// 取消处理
const handleCancel = () => {
  console.log('取消操作')
}

// 页面初始化
onMounted(() => {
  console.log('新增/编辑开发页面已加载')
})
</script>

<style scoped>
.add-edit-page {
  padding: 20px;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.page-header {
  margin-bottom: 30px;
  text-align: center;
}

.page-header h2 {
  color: #409eff;
  margin-bottom: 10px;
  font-size: 28px;
  font-weight: 600;
}

.page-header p {
  color: #666;
  font-size: 16px;
  margin: 0;
}

.demo-actions {
  display: flex;
  gap: 15px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.data-display {
  max-width: 800px;
}

.data-card {
  margin-bottom: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.json-display {
  background-color: #f8f9fa;
  border: 1px solid #e9ecef;
  border-radius: 4px;
  padding: 15px;
  font-size: 13px;
  line-height: 1.5;
  color: #495057;
  max-height: 400px;
  overflow-y: auto;
  white-space: pre-wrap;
  word-break: break-all;
}

/* 自定义插槽样式 */
.custom-section {
  background-color: #f8f9fa;
  border-radius: 8px;
  padding: 16px;
  margin: 10px 0;
}

.custom-section h4 {
  margin: 0 0 12px 0;
  color: #409eff;
  font-size: 16px;
  font-weight: 600;
}

.custom-content {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.custom-content p {
  margin: 0;
  color: #606266;
}

.status-enabled {
  color: #67c23a;
  font-weight: 500;
}

.status-disabled {
  color: #f56c6c;
  font-weight: 500;
}

@media (max-width: 768px) {
  .demo-actions {
    flex-direction: column;
  }

  .demo-actions .el-button {
    width: 100%;
  }

  .page-header h2 {
    font-size: 24px;
  }

  .custom-content {
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
  }
}
</style>