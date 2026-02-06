<template>
  <div class="guide-container">
    <h2>🚀 快速开始</h2>

    <h3>1. 安装依赖</h3>
    <pre class="code-block">npm install ai-table-components</pre>

    <h3>2. 在组件中使用</h3>
    <pre class="code-block">import { AiTableModules, AddReuse ,SimpleDetail} from "ai-table-components"
// 注释：SimpleDetail 是详情组件，AddReuse 是抽屉表单组件，AiTableModules 是表格组件
import "ai-table-components/dist/style.css"</pre>

    <h3>3. 数据接口对接</h3>
    <p>在 <code>handleSearch</code> 和 <code>handlePageChange</code> 等方法中对接后端接口：
    </p>
    <pre class="code-block">handleSearch: async (params) => {
  tableConfig.loading = true
  try {
    const res = await fetch('/api/your-endpoint', {
      method: 'POST',
      body: JSON.stringify(params)
    })
    const data = await res.json()
    tableConfig.data = data.list
    tableConfig.pager.total = data.total
  } catch (error) {
    ElMessage.error('加载失败')
  } finally {
    tableConfig.loading = false
  }
}</pre>

    <h2>💡 常见场景</h2>

    <div class="faq-item">
      <h4>Q: 如何添加列表多选功能？</h4>
      <p>A: 1. 在配置中开启"列表多选"开关</p>
      <p>2. 实现 <code>handleSelectionChange</code> 方法获取选中数据</p>
      <p>3. 生成的代码会自动包含多选功能</p>
    </div>

    <div class="faq-item">
      <h4>Q: 如何自定义列的显示内容？</h4>
      <p>A: 1. 在表头配置中开启"使用插槽"</p>
      <p>2. 填写插槽名称（如 "name"）</p>
      <p>3. 在生成的代码中找到对应的插槽，自定义内容</p>
    </div>

    <div class="faq-item">
      <h4>Q: 如何处理操作按钮的点击事件？</h4>
      <p>A: 在 <code>handleRowAction</code> 方法中根据 <code>actionKey</code> 判断是哪个按钮：
      </p>
      <pre class="code-block">handleRowAction: (actionKey, row) => {
  if (actionKey === "detail") {
    // 处理详情
    detailRef.value.show(row)
  } else if (actionKey === "edit") {
    // 处理编辑
    drawerVisible.value = true
  }
}</pre>
    </div>

    <div class="faq-item">
      <h4>Q: 如何获取多选的数据？</h4>
      <p>A: 开启"列表多选"后，在 <code>handleSelectionChange</code> 方法中获取：</p>
      <pre class="code-block">handleSelectionChange: (selection) => {
  console.log("选中的数据:", selection)
  // selection 是选中行的数组
}</pre>
    </div>

    <div class="faq-item">
      <h4>Q: 如何使用抽屉表单？</h4>
      <p>A: 1. 开启"是否需要抽屉表单"开关</p>
      <p>2. 添加表单字段配置</p>
      <p>3. 生成的代码会包含完整的 AddReuse 组件配置</p>
      <p>4. 在 <code>drawerConfig.handleConfirm</code> 中处理表单提交</p>
    </div>

    <div class="faq-item">
      <h4>Q: 找不到想要的功能或属性？</h4>
      <p>A: 点击"属性说明"按钮，使用搜索功能查找：</p>
      <p>• 搜索中文：如"多选"、"拖拽"、"导入"</p>
      <p>• 搜索英文：如"selection"、"drag"、"import"</p>
      <p>• 搜索属性名：如"form-data"、"handleAdd"</p>
    </div>

    <h2>📝 快速搜索技巧</h2>

    <table class="search-table">
      <thead>
        <tr>
          <th>功能需求</th>
          <th>搜索关键词</th>
          <th>对应属性</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>列表多选</td>
          <td>多选 / selection</td>
          <td>:handleSelectionChange</td>
        </tr>
        <tr>
          <td>新增功能</td>
          <td>新增 / add</td>
          <td>:handleAdd</td>
        </tr>
        <tr>
          <td>删除功能</td>
          <td>删除 / delete</td>
          <td>:handleDelete</td>
        </tr>
        <tr>
          <td>拖拽排序</td>
          <td>拖拽 / drag</td>
          <td>:draggable, :handleRowDrag</td>
        </tr>
        <tr>
          <td>展开行</td>
          <td>展开 / expand</td>
          <td>:expandable, :handleExpandChange</td>
        </tr>
        <tr>
          <td>导入功能</td>
          <td>导入 / import</td>
          <td>:importApi, :handleImport</td>
        </tr>
        <tr>
          <td>抽屉表单</td>
          <td>表单 / form-data</td>
          <td>:form-config, :form-data</td>
        </tr>
      </tbody>
    </table>

    <h2>🎯 更多帮助</h2>
    <p>如需更多帮助，请：</p>
    <ul>
      <li>查看"属性说明"了解所有可用属性</li>
      <li>使用搜索功能快速定位需要的功能</li>
      <li>参考生成的代码中的 TODO 注释</li>
    </ul>
  </div>
</template>

<script setup>
</script>

<style scoped>
.guide-container {
  padding: 0 20px 20px 20px;
  line-height: 1.8;
  overflow-y: auto;
}

.guide-container h2 {
  font-size: 22px;
  margin-top: 0;
  margin-bottom: 20px;
  color: #303133;
  border-bottom: 2px solid #409eff;
  padding-bottom: 10px;
}

.guide-container h3 {
  font-size: 16px;
  margin-top: 24px;
  margin-bottom: 12px;
  color: #409eff;
}

.guide-container h4 {
  font-size: 15px;
  margin: 12px 0 8px 0;
  color: #606266;
  font-weight: 600;
}

.guide-container p {
  color: #606266;
  margin: 8px 0;
  font-size: 14px;
}

.guide-container ul {
  color: #606266;
  font-size: 14px;
  padding-left: 24px;
}

.guide-container li {
  margin: 6px 0;
}

.guide-container code {
  background: #f5f7fa;
  padding: 2px 8px;
  border-radius: 3px;
  font-family: "Consolas", "Monaco", monospace;
  font-size: 13px;
  color: #e6a23c;
}

.code-block {
  background: #282c34;
  color: #abb2bf;
  padding: 16px;
  border-radius: 6px;
  overflow-x: auto;
  margin: 12px 0;
  font-size: 13px;
  line-height: 1.6;
  font-family: "Consolas", "Monaco", monospace;
}

.faq-item {
  background: #f5f7fa;
  padding: 16px;
  border-radius: 6px;
  margin-bottom: 16px;
  border-left: 4px solid #409eff;
}

.faq-item h4 {
  margin-top: 0;
  color: #409eff;
  font-size: 15px;
}

.faq-item p {
  margin: 8px 0;
  font-size: 14px;
}

.faq-item .code-block {
  margin: 12px 0;
}

.search-table {
  width: 100%;
  border-collapse: collapse;
  margin: 16px 0;
  font-size: 14px;
}

.search-table th,
.search-table td {
  border: 1px solid #e4e7ed;
  padding: 12px;
  text-align: left;
}

.search-table th {
  background: #f5f7fa;
  font-weight: 600;
  color: #303133;
}

.search-table td {
  color: #606266;
}

.search-table tr:hover {
  background: #fafafa;
}

.search-table code {
  background: #ecf5ff;
  color: #409eff;
}
</style>
