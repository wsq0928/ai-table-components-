# AI Table Modules 组件文档

> 一套完整的列表页面解决方案，包含搜索、表格、分页、操作等功能、
>
> 新增 选中 

---

## 📦 组件列表

### 1. `index.vue` - 主表格组件 ⭐
**核心组件**，整合了所有子组件，提供完整的列表页面功能。

**功能特性**：
- ✅ 数据展示（表格）
- ✅ 搜索条件（支持多种类型）
- ✅ 顶部按钮（新增、删除、导入）
- ✅ 表头配置（显示/隐藏列）
- ✅ 行操作（编辑、删除、详情等）
- ✅ 分页功能
- ✅ 多选功能
- ✅ 排序功能
- ✅ 自定义插槽

---

### 2. `search-form.vue` - 搜索表单组件 🔍
提供灵活的搜索条件配置。

**支持的字段类型**：
- `input` - 输入框
- `number` - 数字输入
- `select` - 下拉选择
- `select-multiple` - 下拉多选
- `date` - 单个日期
- `date-range` - 日期范围
- `tag-input` - 标签输入

**特性**：
- 📊 支持字段折叠（超出部分放入弹层）
- ⌨️ 回车搜索
- 🔄 一键重置
- 🎨 自定义插槽

---

### 3. `settings-headers.vue` - 表头配置组件 ⚙️
允许用户动态显示/隐藏表格列。

**功能**：
- ☑️ 全选/取消全选
- 👁️ 显示/隐藏列
- 💾 记忆用户选择

---

### 4. `action-buttons.vue` - 操作按钮组件 🎯
智能显示行操作按钮。

**特性**：

- 🔘 3个以内：全部平铺显示
- 📋 超过3个：前2个平铺 + 下拉菜单
- ⚠️ 删除操作自动确认框

---

### 5. `multi-tooltips.vue` - 多标签提示组件 🏷️
优雅地展示多个标签。

**特性**：

- 🎨 2个以内：全部展示
- 💡 超过2个：显示第1个 + `+N` 悬停提示
- 📦 自动折叠，节省空间

---

### 6. `simple-detail.vue` - 详情组件 📄
以抽屉形式展示详细信息。

**特性**：
- 📋 使用 `el-descriptions` 展示
- 🏷️ 支持 `dict`（字典标签）
- 🎯 支持 `multiTooltips`（多标签）
- 🔧 支持自定义插槽

---

### 7. `import.vue` - 导入组件 📥
文件上传导入功能。

**特性**：
- 📎 拖拽上传
- 📏 文件大小限制
- 📋 支持多种格式（.csv, .xlsx, .xls）
- ✅ 上传成功回调

---

### 8. `tag-input.vue` - 标签输入组件 🏷️
输入多个标签的组件。

**特性**：
- ⌨️ 回车 / 逗号 / 分号分隔
- 🔢 支持最大数量限制
- ✨ 自动去重
- 📋 粘贴批量添加

---

### 9. `addReuse.vue` - 抽屉表单组件 📝
通用的新增/编辑表单组件。

**特性**：

- 🔄 自动重置（新增模式）
- ✏️ 自动回填（编辑模式）
- 🎨 支持20+种控件类型
- ✅ 内置表单验证

---

## 🎯 index.vue - 核心方法说明

### Props（属性）

| 属性 | 类型 | 默认值 | 说明 |
|------|------|--------|------|
| `data` | Array | `[]` | 表格数据 |
| `headers` | Array | `[]` | 表头配置 |
| `loading` | Boolean | `false` | 加载状态 |
| `pager` | Object | `null` | 分页配置 |
| `searchFields` | Array | `[]` | 搜索字段配置 |
| `searchFieldsNumber` | Number | `null` | 直接展示的检索项数量 |
| `rowActions` | Array | `[]` | 行操作配置 |
| `rowActionsWidth` | Number | `null` | 操作列宽度 |
| `rowActionsFixed` | String | `'right'` | 操作列固定位置 |
| `expandable` | Boolean | `false` | 是否显示展开行 |
| `handleSearch` | Function | `null` | 搜索方法 |
| `handleReset` | Function | `null` | 重置方法 |
| `handleAdd` | Function | `null` | 新增方法 |
| `handleDelete` | Function | `null` | 批量删除方法 |
| `importApi` | String | `null` | 导入接口地址 |
| `handleImport` | Function | `null` | 导入成功回调 |
| `handlePageChange` | Function | `null` | 分页变化方法 |
| `handleSizeChange` | Function | `null` | 每页条数变化方法 |
| `handleRowAction` | Function | `null` | 行操作方法 |
| `handleSelectionChange` | Function | `null` | 选择变化方法 |
| `handleSortChange` | Function | `null` | 排序变化方法 |

---

### 事件处理方法

#### 1. **搜索相关**

##### `onSearch()`
**说明**：执行搜索操作  
**逻辑**：
1. 复制 `searchForm` 数据
2. 清理空值（空字符串、null、空数组）
3. 调用 `props.handleSearch(params)`

**使用场景**：用户点击"搜索"按钮时触发

---

##### `onReset()`
**说明**：重置搜索条件  
**逻辑**：
1. 调用 `initSearchForm()` 重置表单
2. 调用 `props.handleReset()`
3. 如果没有提供重置方法，自动触发搜索

**使用场景**：用户点击"重置"按钮时触发

---

#### 2. **按钮操作相关**

##### `onAdd()`
**说明**：新增操作  
**逻辑**：调用 `props.handleAdd()`

**使用场景**：用户点击顶部"新增"按钮

---

##### `onBatchDelete()`
**说明**：批量删除操作  
**逻辑**：
1. 检查是否有选中行
2. 调用 `props.handleDelete(selectedRows.value)`
3. 清空选中状态

**使用场景**：用户点击顶部"删除"按钮

---

##### `onImportSuccess(data)`
**说明**：导入成功回调  
**参数**：
- `data`: 导入返回的数据

**逻辑**：调用 `props.handleImport(data)`

**使用场景**：文件导入成功后触发

---

#### 3. **表格操作相关**

##### `onRowAction(actionKey, row)`
**说明**：行操作处理  
**参数**：
- `actionKey`: 操作标识（如 'edit', 'delete', 'detail'）
- `row`: 当前行数据

**逻辑**：调用 `props.handleRowAction(actionKey, row)`

**使用场景**：用户点击行内操作按钮

---

##### `onSelectionChange(selection)`
**说明**：选择变化处理  
**参数**：
- `selection`: 选中的行数据数组

**逻辑**：
1. 更新 `selectedRows.value`
2. 调用 `props.handleSelectionChange(selection)`

**使用场景**：用户勾选/取消勾选表格行

---

##### `onSortChange({ prop, order })`
**说明**：排序变化处理  
**参数**：
- `prop`: 排序字段
- `order`: 排序方向（'ascending' / 'descending'）

**逻辑**：调用 `props.handleSortChange({ prop, order })`

**使用场景**：用户点击表头排序

---

#### 4. **分页相关**

##### `onPageChange(page)`
**说明**：页码变化处理  
**参数**：
- `page`: 新的页码

**逻辑**：调用 `props.handlePageChange(page)`

**使用场景**：用户切换页码

---

##### `onSizeChange(size)`
**说明**：每页条数变化处理  
**参数**：
- `size`: 新的每页条数

**逻辑**：调用 `props.handleSizeChange(size)`

**使用场景**：用户修改每页显示条数

---

#### 5. **表头配置相关**

##### `handleHeadersUpdate(headers)`
**说明**：表头更新处理  
**参数**：
- `headers`: 新的可见表头数组

**逻辑**：更新 `visibleHeaders.value`

**使用场景**：用户通过表头配置显示/隐藏列

---

### 内部方法

#### 1. **初始化方法**

##### `initSearchForm()`
**说明**：初始化搜索表单数据  
**逻辑**：
- `tag-input` / `select-multiple` → `[]`
- `date-range` / `date` → `null`
- `number` → `null`
- 其他 → `""`

---

##### `initVisibleHeaders()`
**说明**：初始化可见表头  
**逻辑**：复制 `props.headers` 到 `visibleHeaders`

---

#### 2. **工具方法**

##### `getOptions(field)`
**说明**：获取字段选项  
**参数**：
- `field`: 字段配置对象

**返回**：
- 如果 `field.options` 是函数，调用并返回结果
- 否则直接返回 `field.options`

---

##### `getCellValue(row, header)`
**说明**：获取单元格值  
**参数**：
- `row`: 行数据
- `header`: 表头配置

**返回**：`row[header.prop] ?? ""`

---

##### `formatCellValue(row, header)`
**说明**：格式化单元格值  
**参数**：
- `row`: 行数据
- `header`: 表头配置

**逻辑**：
1. 获取原始值
2. 如果有 `header.formatter` 函数，调用格式化
3. 否则返回原始值

---

##### `getDictLabel(value, dict)`
**说明**：从字典中获取标签  
**参数**：
- `value`: 值
- `dict`: 字典数组 `[{ label, value, type }]`

**返回**：匹配的 label 或原始 value

---

##### `getDictType(value, dict)`
**说明**：从字典中获取类型  
**参数**：
- `value`: 值
- `dict`: 字典数组

**返回**：匹配的 type 或 `undefined`

---

##### `getActionsColumnWidth(actions)`
**说明**：计算操作列宽度  
**参数**：
- `actions`: 操作按钮数组

**逻辑**：
- ≤ 3个：`actionCount * 60 + 20`
- \> 3个：`200`（固定宽度）

---

### 暴露的方法（defineExpose）

#### `getSelectedRows()`
**说明**：获取选中的行数据  
**返回**：`selectedRows.value`

---

#### `clearSelection()`
**说明**：清空选中状态  
**逻辑**：
1. 清空 `selectedRows.value`
2. 调用 `tableRef.value?.clearSelection()`

---

#### `refresh()`
**说明**：刷新列表（重新搜索）  
**逻辑**：调用 `onSearch()`

---

## 💡 使用示例

### 基础用法

```vue
<template>
  <AiTableModules
    :data="tableConfig.data"
    :headers="tableConfig.headers"
    :loading="tableConfig.loading"
    :pager="tableConfig.pager"
    :searchFields="tableConfig.searchFields"
    :rowActions="tableConfig.rowActions"
    :handleSearch="tableConfig.handleSearch"
    :handleReset="tableConfig.handleReset"
    :handleAdd="tableConfig.handleAdd"
    :handleDelete="tableConfig.handleDelete"
    :handlePageChange="tableConfig.handlePageChange"
    :handleSizeChange="tableConfig.handleSizeChange"
    :handleRowAction="tableConfig.handleRowAction"
    :handleSelectionChange="tableConfig.handleSelectionChange"
    :height="tableConfig.height"
  />
</template>

<script setup>
import { reactive } from "vue"
import AiTableModules from "../../components/ai-table-modules/index.vue"

const tableConfig = reactive({
  height: "100%",
  
  // 表格数据
  data: [
    { id: 1, name: "张三", age: 25, status: 1 },
    { id: 2, name: "李四", age: 30, status: 0 }
  ],
  
  // 表头配置
  headers: [
    { prop: "id", label: "ID", width: 80 },
    { prop: "name", label: "姓名", width: 120 },
    { prop: "age", label: "年龄", width: 100 },
    { 
      prop: "status", 
      label: "状态", 
      width: 100,
      dict: [
        { label: "启用", value: 1, type: "success" },
        { label: "禁用", value: 0, type: "danger" }
      ]
    }
  ],
  
  // 加载状态
  loading: false,
  
  // 分页配置
  pager: {
    current: 1,
    pageSize: 10,
    total: 100
  },
  
  // 搜索字段
  searchFields: [
    { type: "input", prop: "name", label: "姓名" },
    { 
      type: "select", 
      prop: "status", 
      label: "状态",
      options: [
        { label: "启用", value: 1 },
        { label: "禁用", value: 0 }
      ]
    },
    { type: "date-range", prop: "dateRange", label: "日期范围" }
  ],
  
  // 行操作
  rowActions: [
    { key: "edit", label: "编辑", type: "primary" },
    { key: "delete", label: "删除", type: "danger" }
  ],
  
  // 搜索处理
  handleSearch: (params) => {
    console.log("搜索参数:", params)
    // TODO: 调用API
  },
  
  // 重置处理
  handleReset: () => {
    console.log("重置搜索")
    // TODO: 重新加载数据
  },
  
  // 新增处理
  handleAdd: () => {
    console.log("新增")
    // TODO: 打开新增弹窗
  },
  
  // 删除处理
  handleDelete: (selectedRows) => {
    console.log("删除选中行:", selectedRows)
    // TODO: 调用删除API
  },
  
  // 分页处理
  handlePageChange: (page) => {
    tableConfig.pager.current = page
    // TODO: 重新加载数据
  },
  
  handleSizeChange: (size) => {
    tableConfig.pager.pageSize = size
    tableConfig.pager.current = 1
    // TODO: 重新加载数据
  },
  
  // 行操作处理
  handleRowAction: (actionKey, row) => {
    if (actionKey === "edit") {
      console.log("编辑:", row)
      // TODO: 打开编辑弹窗
    } else if (actionKey === "delete") {
      console.log("删除:", row)
      // TODO: 调用删除API
    }
  },
  
  // 选择变化处理
  handleSelectionChange: (selection) => {
    console.log("选中行:", selection)
  }
})
</script>
```

---

## 🎨 高级特性

### 1. 自定义插槽

```vue
<AiTableModules ...>
  <!-- 自定义工具栏左侧 -->
  <template #toolbar-left>
    <el-button type="warning">导出</el-button>
  </template>
  
  <!-- 自定义搜索右侧 -->
  <template #search-extra="{ searchForm }">
    <el-button @click="advancedSearch">高级搜索</el-button>
  </template>
  
  <!-- 自定义单元格 -->
  <template #statusSlot="{ row }">
    <el-tag :type="row.status ? 'success' : 'danger'">
      {{ row.status ? '启用' : '禁用' }}
    </el-tag>
  </template>
  
  <!-- 展开行 -->
  <template #expand="{ row }">
    <div>详细信息: {{ row.detail }}</div>
  </template>
</AiTableModules>
```

### 2. 字典标签（dict）

```javascript
{
  prop: "status",
  label: "状态",
  dict: [
    { label: "待审核", value: 0, type: "info" },
    { label: "已通过", value: 1, type: "success" },
    { label: "已拒绝", value: 2, type: "danger" }
  ]
}
```

### 3. 多标签提示（multiTooltips）

```javascript
{
  prop: "tags",
  label: "标签",
  multiTooltips: true  // 数据为 ["标签1", "标签2", "标签3"]
}
```

### 4. 表头配置功能

用户可以通过右上角的设置按钮自定义显示/隐藏列。

---

## 📚 相关文件

```
src/components/ai-table-modules/
├── index.vue              # 主表格组件
├── search-form.vue        # 搜索表单组件
├── settings-headers.vue   # 表头配置组件
├── action-buttons.vue     # 操作按钮组件
├── multi-tooltips.vue     # 多标签提示组件
├── simple-detail.vue      # 详情组件
├── import.vue            # 导入组件
└── tag-input.vue         # 标签输入组件

src/modules/add/components/
└── addReuse.vue          # 抽屉表单组件
```

---

## 🔗 相关链接

- [Element Plus 文档](https://element-plus.org/)
- [Vue 3 文档](https://cn.vuejs.org/)

---

## 📝 更新日志

### v1.3.0 (2026-01-29)
- ✨ 新增 `date` 单个日期选择
- ✨ 新增 `select-multiple` 下拉多选
- 🐛 修复搜索框宽度显示问题
- ♻️ 优化 AddReuse 组件自动重置逻辑
- ♻️ 优化选项配置（使用 label/value 输入框）
- 🎨 优化生成器 UI（折叠面板）

### v1.2.0
- ✨ 添加详情组件 `simple-detail.vue`
- ✨ 支持字典标签（dict）
- ✨ 支持多标签提示（multiTooltips）

### v1.1.0
- ✨ 添加表头配置功能
- ✨ 添加导入组件
- 🐛 修复若干 bug

### v1.0.0
- 🎉 首次发布

---

**Made with ❤️ by AI Assistant**
