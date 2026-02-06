# AiTableModules 使用说明（示例页）

## 组件引入

- 组件：`src/components/ai-table-modules/index.vue`
- 示例：`src/modules/list/index.vue`

## 基本绑定

- 数据：`:data="tableConfig.data"` —— 表格行数据
- 表头：`:headers="tableConfig.headers"` —— 列配置（`prop/label/width/...`）
- 加载：`:loading="tableConfig.loading"` —— 控制表格 loading
- 分页：`:pagination="tableConfig.pagination"` —— `current/pageSize/total/...`
- 搜索：`:searchFields="tableConfig.searchFields"` —— 搜索项配置
- 操作列：`:rowActions="tableConfig.rowActions"` —— 行按钮列表
- 高度：`:height="tableConfig.height"` —— 表格高度
- 多选：`:selection="true"` —— 是否显示多选列
- 展开：`:expandable="true"` —— 是否显示展开行
- 额外：`tableProps` —— 透传给 `el-table` 的属性

## 常用回调

- `:handleSearch="tableConfig.handleSearch"` —— 点击搜索/回车触发
- `:handleReset="tableConfig.handleReset"` —— 重置
- `:handleAdd="tableConfig.handleAdd"` —— 新增按钮
- `:handleDelete="tableConfig.handleDelete"` —— 批量删除（传入选中行）
- `:handlePageChange="tableConfig.handlePageChange"` —— 页码变化
- `:handleSizeChange="tableConfig.handleSizeChange"` —— 每页数量变化
- `:handleRowAction="tableConfig.handleRowAction"` —— 行操作按钮回调
- `:handleSelectionChange="tableConfig.handleSelectionChange"` —— 选中变化
- `:handleSortChange="tableConfig.handleSortChange"` —— 排序变化

## 搜索与折叠

- `:searchFieldsNumber="N"` —— 直接展示前 N 个搜索项，其余收进弹层
- 弹层触发：搜索按钮左侧的图标（点击展开，再点收起）
- 搜索项类型：`input/number/select/date-range/tag-input`
  - `select` 需提供 `options`（数组或函数）
  - `date-range` 支持 `placeholder/format/valueFormat/shortcuts`
  - `tag-input` 支持去重、最大数量

## 插槽

- 工具栏左：`<template #toolbar-left> ... </template>` —— 可放新增、导出等按钮
- 工具栏右：`<template #toolbar-right> ... </template>` —— 额外右侧自定义区域
- 搜索区额外：`<template #search-extra> ... </template>` —— 搜索按钮左侧附加内容
- 展开行：`<template #expand="{ row }"> ... </template>`
- 自定义列：在 `headers` 中配置 `slotName`，再使用 `<template #slotName="{ row }"> ... </template>`

## 行操作

- `rowActions` 数组元素：`{ key, label, type }`
- 回调：`handleRowAction(actionKey, row)`

## 分页

- `pagination`：`current/pageSize/total/pageSizes/layout`
- 事件：`handlePageChange`、`handleSizeChange`

## 其它

- 选择行：通过 `selection` 开启，多选列显示；`getSelectedRows()` 可从暴露的方法获取
- 刷新：组件暴露 `refresh()` 会重新触发 `handleSearch`
- 清空选中：`clearSelection()` 暴露方法
