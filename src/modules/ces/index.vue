<template>
  <div class="list-module">
    <AiTableModules
      :data="tableConfig.data"
      :headers="tableConfig.headers"
      :loading="tableConfig.loading"
      :pager="tableConfig.pager"
      :searchFields="tableConfig.searchFields"
      :searchFieldsNumber="2"
      :rowActions="tableConfig.rowActions"
      :rowActionsFixed="right"
      :handleSearch="tableConfig.handleSearch"
      :handleReset="tableConfig.handleReset"
      :handleAdd="tableConfig.handleAdd"
      :handleDelete="tableConfig.handleDelete"
      :handleSelectionChange="tableConfig.handleSelectionChange"
      :handlePageChange="tableConfig.handlePageChange"
      :handleSizeChange="tableConfig.handleSizeChange"
      :handleRowAction="tableConfig.handleRowAction"
      :height="tableConfig.height"
    >
    </AiTableModules>

    <!-- 抽屉表单 -->
    <AddReuse
      v-model:visible="drawerVisible"
      :form-config="drawerConfig.formConfig"
      :form-data="drawerConfig.formData"
      :mode="drawerConfig.mode"
      :title="drawerConfig.title"
      confirm-button-text="确定"
      cancel-button-text="取消"
      :on-confirm="drawerConfig.handleConfirm"
      :on-cancel="drawerConfig.handleCancel"
    >
      <!-- 带label的插槽示例 -->
      <template #iamge="{ formData, mode, config }">
        <el-form-item :label="config.label">
          我是图片插槽
        </el-form-item>
      </template>
    </AddReuse>
    <!-- 详情组件 -->
    <!-- 如需修改详情请重新复制此数组，并修改组件绑定数据 -->
    <SimpleDetail
      ref="detailRef"
      title="详情"
      :options="tableConfig.headers"
    />
  </div>
</template>
<script setup>
import { reactive, ref } from "vue"
import { ElMessage } from "element-plus"
import { AiTableModules, AddReuse, SimpleDetail } from "ai-table-components"
import "ai-table-components/dist/style.css"

const detailRef = ref(null)

const tableConfig = reactive({
  height: "785",

  data: [
    {
      id: 1,
      title: "示例标题",
      url: "示例访问链接",
      username: "示例username",
      password: "示例password",
      description: "示例description",
      about: "示例关于",
      scope: ["示例1", "示例2", "示例3"]
    }
  ],

  headers: [
    {
      prop: "title",
      label: "标题",
      width: 150,
      tooltip: true
    },
    {
      prop: "url",
      label: "访问链接",
      width: 150,
      tooltip: true
    },
    {
      prop: "username",
      label: "账号",
      width: 150,
      tooltip: true
    },
    {
      prop: "password",
      label: "示例密码",
      width: 150,
      tooltip: true
    },
    {
      prop: "scope",
      label: "可见范围",
      width: 150,
      multiTooltips: true
    },
    {
      prop: "description",
      label: "描述",
      tooltip: true
    },
    {
      prop: "about",
      label: "关于",
      tooltip: true
    }
  ],

  loading: false,

  pager: {
    current: 1,
    pageSize: 10,
    total: 1
  },

  rowActions: [
    { key: "detail", label: "详情", type: "primary" },
    { key: "edit", label: "编辑", type: "primary" }
  ],
  rowActionsWidth: null,
  rowActionsFixed: "right",

  searchFields: [
    {
      prop: "title",
      label: "标题",
      type: "input",
      placeholder: "请输入标题"
    },
    {
      prop: "scope",
      label: "部门",
      type: "select",
      placeholder: "请选择部门"
      ,
      options: [
        { label: "通用", value: 0 },
        { label: "专项一部", value: 1 },
        { label: "专项二部", value: 2 },
        { label: "专项三部", value: 3 },
        { label: "专项四部", value: 4 }
      ]
    }
  ],

  handleSearch: (params) => {
    console.log("搜索参数:", params)
    ElMessage.success("搜索功能已触发")
    // TODO: 在这里添加实际的搜索逻辑
  },

  handleReset: () => {
    console.log("重置搜索")
    ElMessage.info("已重置搜索条件")
    // TODO: 在这里添加实际的重置逻辑
  },

  handleAdd: () => {
    drawerConfig.mode = "add"
    drawerConfig.title = "新增页面"
    // AddReuse组件会自动清空表单，无需手动重置
    drawerVisible.value = true
  },

  handleDelete: (selectedRows) => {
    console.log("删除选中行:", selectedRows)
    ElMessage.info(`删除 ${selectedRows.length} 条数据`)
    // TODO: 在这里添加实际的删除逻辑
  },
  handleSelectionChange: (selection) => {
    console.log("选中行变化:", selection)
  },
  handlePageChange: (page) => {
    console.log("页码变化:", page)
    tableConfig.pager.current = page
    // TODO: 在这里添加实际的分页逻辑
  },

  handleSizeChange: (size) => {
    console.log("每页条数变化:", size)
    tableConfig.pager.pageSize = size
    tableConfig.pager.current = 1
    // TODO: 在这里添加实际的分页逻辑
  },

  handleRowAction: (actionKey, row) => {
    console.log("行操作:", actionKey, row)
    if (actionKey === "detail") {
      detailRef.value.show(row)
      return
    }
    if (actionKey === "edit") {
      drawerConfig.mode = "edit"
      drawerConfig.title = "编辑页面"
      Object.assign(drawerConfig.formData, row)
      drawerVisible.value = true
      return
    }
    ElMessage.success(`${actionKey}：${row.title}`)
    // TODO: 在这里添加实际的行操作逻辑
  }
})

const drawerVisible = ref(false)

const drawerConfig = reactive({
  mode: "add",
  title: "新增页面",

  formConfig: [
    {
      prop: "title", label: "标题", type: "input",
      required: true,
      validator: "name"
    },
    {
      prop: "url", label: "访问链接", type: "input",
      required: true
    },
    {
      prop: "username", label: "示例账号", type: "input",
      required: true
    },
    {
      prop: "password", label: "示例密码", type: "input",
      required: true
    },
    {
      prop: "scope", label: "可见范围",
      type: "radio",
      required: true,
      options:
        [{ label: "通用", value: 'common' },
        { label: "按部门分域", value: 'privacy' },]
    },
    {
      prop: "dentIds",
      label: "部门",
      show: (formData) => formData.scope === 'privacy',
      type: "select",
      required: true,
      options: [
        { label: "专项一部", value: 1 },
        { label: "专项二部", value: 2 },
        { label: "专项三部", value: 3 },
        { label: "专项四部", value: 4 }
      ]
    },
    {
      prop: "description", label: "描述", type: "textarea",
      required: true
    },
    {
      prop: "about", label: "关于", type: "textarea"
    },
    {
      prop: "image", label: "图片", type: "image"
    }
  ],

  formData: reactive({
    title: "",
    url: "",
    username: "",
    password: "",
    description: "",
    about: "",
    scope: []
  }),

  handleConfirm: async (data) => {
    try {
      console.log(drawerConfig.title + "数据:", data)
      if (drawerConfig.mode === "add") {
        const newItem = { id: tableConfig.data.length + 1, ...data }
        tableConfig.data.unshift(newItem)
        tableConfig.pager.total += 1
      } else {
        const index = tableConfig.data.findIndex(item => item.id === data.id)
        if (index !== -1) {
          tableConfig.data[index] = { ...tableConfig.data[index], ...data }
        }
      }
      drawerVisible.value = false
      ElMessage.success(drawerConfig.title + "成功")
    } catch (error) {
      console.error(drawerConfig.title + "失败:", error)
      ElMessage.error(drawerConfig.title + "失败")
    }
  },

  handleCancel: () => {
    // AddReuse 组件会自动处理重置逻辑
    console.log("取消操作")
  }
})
</script>
<style scoped>
.list-module {
  padding: 0;
  background-color: #f5f5f5;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
</style>