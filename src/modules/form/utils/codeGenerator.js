/**
 * 代码生成器工具
 * 根据配置生成完整的 Vue 组件代码
 */

/**
 * 生成完整的 Vue 代码
 * @param {Object} config - 配置对象
 * @returns {String} 生成的代码
 */
export function generateCompleteVueCode(config) {
  // 从统一字段配置中提取各部分配置
  const extractedConfig = extractFieldsConfig(config)
  
  const template = generateTemplate(extractedConfig)
  const script = generateScript(extractedConfig)
  const style = generateStyle()
  
  return template + script + style
}

/**
 * 从统一字段配置中提取各组件所需的配置
 * @param {Object} config - 原始配置
 * @returns {Object} 提取后的配置
 */
function extractFieldsConfig(config) {
  const extracted = { ...config }
  
  // 1. 提取列表字段配置（适用于 AiTableModules 的 headers）
  extracted.headers = config.fields
    .filter(f => f.scenes.includes('list'))
    .map(f => ({
      prop: f.prop,
      label: f.label,
      ...f.table,
      // 如果有枚举配置，需要转换格式
      dict: f.table.useDict && f.table.dictItems ? f.table.dictItems : undefined
    }))
    .map(header => {
      // 清理不需要的属性
      const cleaned = { ...header }
      delete cleaned.useDict
      delete cleaned.dictItems
      delete cleaned.useSlot
      if (!cleaned.dict || cleaned.dict.length === 0) {
        delete cleaned.dict
      }
      if (!cleaned.slotName) {
        delete cleaned.slotName
      }
      return cleaned
    })
  
  // 2. 提取表单字段配置（适用于 AddReuse 的 formConfig）
  const formFields = config.fields.filter(f => f.scenes.includes('form'))
  extracted.drawerFormFields = formFields.map(f => ({
    prop: f.prop,
    label: f.label,
    ...f.form
  }))
  extracted.hasDrawerForm = formFields.length > 0
  
  // 3. 提取检索字段配置（适用于 SearchForm 的 searchFields）
  extracted.searchFields = config.fields
    .filter(f => f.scenes.includes('search'))
    .map(f => ({
      prop: f.prop,
      label: f.label,
      type: f.search.type,
      placeholder: f.search.placeholder || `请${f.search.type === 'select' ? '选择' : '输入'}${f.label}`,
      options: f.search.options || []
    }))
  
  // 4. 详情字段配置（适用于 SimpleDetail 的 options）
  // SimpleDetail 使用 headers，所以我们需要为详情字段也生成类似的结构
  // 但在生成代码时，我们会使用 headers 来作为 detailOptions
  
  return extracted
}

/**
 * 生成模板部分
 */
function generateTemplate(config) {
  const slotTemplates = generateSlotTemplates(config)
  const toolbarSlot = config.hasToolbarSlot
    ? `      <template #toolbar-left>\n        <!-- 自定义工具栏按钮 -->\n      </template>\n`
    : ""
  const searchSlot = config.hasSearchSlot
    ? `      <template #search-extra>\n        <!-- 自定义检索条件 -->\n      </template>\n`
    : ""
  const expandSlot = config.expandable
    ? `      <template #expand="{ row }">\n        展开行插槽\n      </template>\n`
    : ""

  const drawerComponent = config.hasDrawerForm
    ? `\n\n    <!-- 抽屉表单 -->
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
    />`
    : ""

  const detailComponent = (config.hasRowActions && config.hasDetailAction)
    ? `\n\n    <!-- 详情组件 -->
    <!-- 详情使用与列表相同的字段配置 -->
    <SimpleDetail
      ref="detailRef"
      title="详情"
      :options="tableConfig.headers"
    />`
    : ""

  let template = '<template>\n  <div class="list-module">\n    <AiTableModules\n      :data="tableConfig.data"\n      :headers="tableConfig.headers"\n      :loading="tableConfig.loading"\n      :pager="tableConfig.pager"\n      :searchFields="tableConfig.searchFields"\n      :searchFieldsNumber="2"'

  if (config.hasRowActions) {
    template += '\n      :rowActions="tableConfig.rowActions"'
  }
  if (config.rowActionsWidth) {
    template += `\n      :rowActionsWidth="${config.rowActionsWidth}"`
  }
  if (config.rowActionsFixed) {
    template += `\n      :rowActionsFixed="${config.rowActionsFixed}"`
  }

  template += '\n      :handleSearch="tableConfig.handleSearch"\n      :handleReset="tableConfig.handleReset"'

  if (config.hasAddButton) {
    template += '\n      :handleAdd="tableConfig.handleAdd"'
  }
  if (config.hasDeleteButton) {
    template += '\n      :handleDelete="tableConfig.handleDelete"'
  }
  if (config.hasImportButton) {
    template += `\n      :importApi="${config.importApi}"\n      :handleImport="tableConfig.handleImport"`
  }

  template += '\n      :handlePageChange="tableConfig.handlePageChange"\n      :handleSizeChange="tableConfig.handleSizeChange"'

  if (config.hasRowActions) {
    template += '\n      :handleRowAction="tableConfig.handleRowAction"'
  }
  if (config.hasSelection) {
    template += '\n      :handleSelectionChange="tableConfig.handleSelectionChange"'
  }

  if (config.draggable) {
    template += '\n      :draggable="true"\n      :handleRowDrag="tableConfig.handleRowDrag"'
  }

  if (config.expandable) {
    template += '\n      :expandable="true"\n      :handleExpandChange="tableConfig.handleTableExpand"'
  }

  template += '\n      :height="tableConfig.height"\n    >'

  if (toolbarSlot) template += toolbarSlot
  if (searchSlot) template += searchSlot
  if (expandSlot) template += expandSlot
  if (slotTemplates) template += slotTemplates

  template += '\n    </AiTableModules>'

  if (drawerComponent) template += drawerComponent
  if (detailComponent) template += detailComponent

  template += '\n  </div>\n</template>'

  return template
}

/**
 * 生成插槽模板
 */
function generateSlotTemplates(config) {
  return config.headers
    .filter((h) => h.useSlot && h.slotName)
    .map(
      (h) =>
        `      <template #${h.slotName}="{ row }">\n        {{ row.${h.prop} }}\n      </template>`
    )
    .join("\n")
}

/**
 * 生成脚本部分
 */
function generateScript(config) {
  const needRef = config.hasDrawerForm || (config.hasRowActions && config.hasDetailAction)
  
  // 生成导入语句
  const componentsToImport = ['AiTableModules']
  if (config.hasDrawerForm) componentsToImport.push('AddReuse')
  if (config.hasRowActions && config.hasDetailAction) componentsToImport.push('SimpleDetail')

  let script = '\n<script setup>\nimport { reactive' + (needRef ? ', ref' : '') + ' } from "vue"\nimport { ElMessage } from "element-plus"\nimport { ' + componentsToImport.join(', ') + ' } from "ai-table-components"\nimport "ai-table-components/dist/style.css"'

  // 添加 ref 定义
  if (config.hasRowActions && config.hasDetailAction) {
    script += '\n\nconst detailRef = ref(null)'
  }

  // 生成 tableConfig
  script += '\n\nconst tableConfig = reactive({\n  height: "785",\n\n'
  script += '  data: [\n    {\n      id: 1,\n' + generateSampleData(config) + '\n    }\n  ],\n\n'
  script += '  headers: [\n' + generateHeadersCode(config) + '\n  ],\n\n'
  script += '  loading: false,\n\n'
  script += '  pager: {\n    current: 1,\n    pageSize: 10,\n    total: 1\n  },'

  // 操作列配置
  const rowActionsCode = generateRowActionsCode(config)
  if (rowActionsCode) {
    script += '\n\n  rowActions: [\n' + rowActionsCode + '\n  ],\n  rowActionsWidth: ' + (config.rowActionsWidth || "null") + ',\n  rowActionsFixed: "' + (config.rowActionsFixed || "right") + '",'
  }

  // 检索字段
  script += '\n\n  searchFields: [\n' + generateSearchFieldsCode(config) + '\n  ],'

  // 添加处理函数
  script += generateHandlers(config)

  script += '\n})'

  // 抽屉表单配置
  if (config.hasDrawerForm) {
    script += generateDrawerConfig(config)
  }

  script += '\n<\/script>'

  return script
}

/**
 * 生成样式部分
 */
function generateStyle() {
  return `
<style scoped>
.list-module {
  padding: 0;
  background-color: #F5F5F5;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
</style>`
}

/**
 * 生成示例数据
 */
function generateSampleData(config) {
  return config.headers
    .map((h) => {
      if (h.multiTooltips) {
        return `      ${h.prop}: ["示例1", "示例2", "示例3"]`
      } else if (h.useDict && h.dictItems && h.dictItems.length > 0) {
        const firstValue = h.dictItems[0].value
        return `      ${h.prop}: ${isNaN(firstValue) ? `"${firstValue}"` : firstValue}`
      }
      return `      ${h.prop}: "示例${h.label}"`
    })
    .join(",\n")
}

/**
 * 生成表头代码
 */
function generateHeadersCode(config) {
  return config.headers
    .map((header) => {
      const parts = [
        "    {",
        `      prop: "${header.prop}",`,
        `      label: "${header.label}"`
      ]
      if (header.width) parts.push(`,\n      width: ${header.width}`)
      if (header.minWidth) parts.push(`,\n      minWidth: ${header.minWidth}`)
      if (header.align && header.align !== "left")
        parts.push(`,\n      align: "${header.align}"`)
      if (header.fixed) parts.push(`,\n      fixed: "${header.fixed}"`)
      if (header.sortable) parts.push(",\n      sortable: true")
      // tooltip 默认为 true，不需要写出来
      if (header.multiTooltips) parts.push(",\n      multiTooltips: true")

      if (header.useDict && header.dictItems && header.dictItems.length > 0) {
        const dictItemsCode = header.dictItems.map(item => {
          const value = isNaN(item.value) ? `"${item.value}"` : item.value
          return `        { label: "${item.label}", value: ${value}, type: "${item.type}" }`
        })
        parts.push(",\n      dict: [")
        parts.push("\n" + dictItemsCode.join(",\n"))
        parts.push("\n      ]")
      }

      if (header.useSlot && header.slotName)
        parts.push(`,\n      slotName: "${header.slotName}"`)
      parts.push("\n    }")
      return parts.join("")
    })
    .join(",\n")
}

/**
 * 生成操作按钮代码
 */
function generateRowActionsCode(config) {
  let rowActionsArray = []

  if (config.hasRowActions && config.hasDetailAction) {
    rowActionsArray.push(`    { key: "detail", label: "详情", type: "primary" }`)
  }

  if (config.hasRowActions && config.hasEditAction) {
    rowActionsArray.push(`    { key: "edit", label: "编辑", type: "primary" }`)
  }

  if (config.hasRowActions && config.rowActions.length > 0) {
    config.rowActions.forEach(action => {
      rowActionsArray.push(`    { key: "${action.key}", label: "${action.label}", type: "${action.type}" }`)
    })
  }

  return rowActionsArray.join(",\n")
}

/**
 * 生成检索字段代码
 */
function generateSearchFieldsCode(config) {
  return config.searchFields
    .map((field) => {
      const parts = [
        "    {",
        `      prop: "${field.prop}",`,
        `      label: "${field.label}",`,
        `      type: "${field.type}",`,
        `      placeholder: "请${field.type === "select" ? "选择" : "输入"}${field.label}"`
      ]
      if (field.type === "select" && field.options && field.options.length > 0) {
        const options = field.options.map(option => {
          const value = isNaN(option.value) ? `"${option.value}"` : option.value
          return `        { label: "${option.label}", value: ${value} }`
        })
        parts.push(",", "      options: [", options.join(",\n"), "      ]")
      }
      parts.push("    }")
      return parts.join("\n")
    })
    .join(",\n")
}

/**
 * 生成处理函数
 */
function generateHandlers(config) {
  let handlers = `

  handleSearch: (params) => {
    console.log("搜索参数:", params)
    ElMessage.success("搜索功能已触发")
    // TODO: 在这里添加实际的搜索逻辑
  },

  handleReset: () => {
    console.log("重置搜索")
    ElMessage.info("已重置搜索条件")
    // TODO: 在这里添加实际的重置逻辑
  },`

  if (config.hasAddButton) {
    if (config.hasDrawerForm) {
      handlers += `

  handleAdd: () => {
    drawerConfig.mode = "add"
    drawerConfig.title = "新增${config.pageName.replace('列表', '')}"
    // AddReuse组件会自动清空表单，无需手动重置
    drawerVisible.value = true
  },`
    } else {
      handlers += `

  handleAdd: () => {
    ElMessage.info("新增按钮")
    // TODO: 在这里添加实际的新增逻辑
  },`
    }
  }

  if (config.hasDeleteButton) {
    handlers += `

  handleDelete: (selectedRows) => {
    console.log("删除选中行:", selectedRows)
    ElMessage.info(\`删除 \${selectedRows.length} 条数据\`)
    // TODO: 在这里添加实际的删除逻辑
  },`
  }

  if (config.hasImportButton) {
    handlers += `

  handleImport: (data) => {
    console.log("导入成功:", data)
    ElMessage.success("导入成功")
    // TODO: 重新加载列表数据
    // tableConfig.handleSearch({})
  },`
  }

  handlers += `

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
  },`

  if (config.hasRowActions) {
    handlers += `

  handleRowAction: (actionKey, row) => {
    console.log("行操作:", actionKey, row)`

    if (config.hasDetailAction) {
      handlers += `
    if (actionKey === "detail") {
      detailRef.value.show(row)
      return
    }`
    }

    if (config.hasEditAction && config.hasDrawerForm) {
      handlers += `
    if (actionKey === "edit") {
      drawerConfig.mode = "edit"
      drawerConfig.title = "编辑${config.pageName.replace('列表', '')}"
      Object.assign(drawerConfig.formData, row)
      drawerVisible.value = true
      return
    }`
    } else if (config.hasEditAction) {
      handlers += `
    if (actionKey === "edit") {
      ElMessage.info("编辑功能")
      // TODO: 在这里添加实际的编辑逻辑
      return
    }`
    }

    handlers += `
    ElMessage.success(\`\${actionKey}：\${row.${config.headers[0]?.prop || "id"}}\`)
    // TODO: 在这里添加实际的行操作逻辑
  },`
  }

  if (config.hasSelection) {
    handlers += `

  handleSelectionChange: (selection) => {
    console.log("选中行变化:", selection)
    // TODO: 在这里处理选中的数据
  }`
  }

  if (config.draggable) {
    if (config.hasSelection) {
      handlers += ','
    }
    handlers += `

  handleRowDrag: ({ row, oldIndex, newIndex, data }) => {
    console.log("被拖拽的行:", row)
    console.log("原位置:", oldIndex)
    console.log("新位置:", newIndex)
    console.log("排序后的完整数据:", data)
    // 更新表格数据
    tableConfig.data = data
    // TODO: 在这里添加实际的拖拽排序逻辑（如调用后端接口保存新顺序）
  }`
  }

  if (config.expandable) {
    if (config.hasSelection || config.draggable) {
      handlers += ','
    }
    handlers += `

  handleTableExpand: (row, expandedRows) => {
    console.log("展开行变化:", row)
    console.log("当前展开的所有行:", expandedRows)
    // TODO: 在这里添加实际的展开行逻辑
  }`
  }

  if (!config.hasSelection && !config.draggable && !config.expandable) {
    handlers = handlers.slice(0, -1)
  }

  return handlers
}

/**
 * 生成抽屉表单配置
 */
function generateDrawerConfig(config) {
  const formFieldsCode = generateFormFieldsCode(config)
  const formDataCode = generateFormDataCode(config)

  return `

const drawerVisible = ref(false)

const drawerConfig = reactive({
  mode: "add",
  title: "新增${config.pageName.replace('列表', '')}",

  formConfig: [
${formFieldsCode}
  ],

  formData: reactive(${formDataCode}),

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
})`
}

/**
 * 生成表单字段代码
 */
function generateFormFieldsCode(config) {
  return config.drawerFormFields
    .map((field) => {
      const parts = [
        "    {",
        `      prop: "${field.prop}",`,
        `      label: "${field.label}",`,
        `      type: "${field.type}"`
      ]

      if (field.placeholder) parts.push(`,\n      placeholder: "${field.placeholder}"`)
      if (field.required) parts.push(",\n      required: true")
      if (field.maxlength) parts.push(`,\n      maxlength: ${field.maxlength}`)
      if (field.min !== null && field.min !== undefined) parts.push(`,\n      min: ${field.min}`)
      if (field.max !== null && field.max !== undefined) parts.push(`,\n      max: ${field.max}`)
      if (field.validator) parts.push(`,\n      validator: "${field.validator}"`)
      if (field.pattern) parts.push(`,\n      pattern: ${field.pattern}`)
      if (field.patternMessage) parts.push(`,\n      patternMessage: "${field.patternMessage}"`)

      if ((field.type === 'select' || field.type === 'select-multiple' || field.type === 'radio' || field.type === 'checkbox') && field.options && field.options.length > 0) {
        const options = field.options.map(option => {
          const value = isNaN(option.value) ? `"${option.value}"` : option.value
          return `        { label: "${option.label}", value: ${value} }`
        })
        parts.push(",", "      options: [", options.join(",\n"), "      ]")
      }

      if (field.activeText) parts.push(`,\n      activeText: "${field.activeText}"`)
      if (field.inactiveText) parts.push(`,\n      inactiveText: "${field.inactiveText}"`)
      if (field.prependText) parts.push(`,\n      prependText: "${field.prependText}"`)
      if (field.appendText) parts.push(`,\n      appendText: "${field.appendText}"`)

      parts.push("\n    }")
      return parts.join("")
    })
    .join(",\n")
}

/**
 * 生成表单数据代码
 */
function generateFormDataCode(config) {
  const sampleFormData = config.drawerFormFields
    .map((field) => {
      let defaultValue = '""'
      if (field.type === 'input-number') defaultValue = '0'
      if (field.type === 'switch') defaultValue = 'false'
      if (field.type === 'select-multiple' || field.type === 'checkbox') defaultValue = '[]'
      if (field.type === 'date-picker' || field.type === 'datetime-picker') defaultValue = 'null'
      return `${field.prop}: ${defaultValue}`
    })
    .join(",\n    ")

  return sampleFormData ? `{\n    ${sampleFormData}\n  }` : '{}'
}
