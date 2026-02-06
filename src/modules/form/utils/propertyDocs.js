/**
 * 组件属性文档配置
 * 按照配置面板顺序组织：
 * 1. 基础属性
 * 2. 顶部按钮属性
 * 3. 检索条件属性
 * 4. 表头配置属性（包括多选、拖拽、展开行）
 * 5. 操作列属性
 * 6. 抽屉表单属性
 * 7. 详情组件属性
 */

export const propertyDocs = {
  basic: {
    title: '📋 AiTableModules 基础属性（必需）',
    properties: [
      {
        key: 'data',
        name: ':data',
        description: '表格数据数组，包含所有行数据',
        required: true,
        type: 'Array',
        example: ':data="tableConfig.data"',
        enabledBy: null
      },
      {
        key: 'headers',
        name: ':headers',
        description: '表头配置数组，定义表格的列结构（字段名、标签、宽度等）',
        required: true,
        type: 'Array',
        example: ':headers="tableConfig.headers"',
        enabledBy: null
      },
      {
        key: 'loading',
        name: ':loading',
        description: '加载状态，控制表格的loading效果',
        required: false,
        type: 'Boolean',
        example: ':loading="tableConfig.loading"',
        enabledBy: null
      },
      {
        key: 'pager',
        name: ':pager',
        description: '分页配置对象，包含 current(当前页)、pageSize(每页条数)、total(总条数)',
        required: false,
        type: 'Object',
        example: ':pager="tableConfig.pager"',
        enabledBy: null
      },
      {
        key: 'height',
        name: ':height',
        description: '表格高度，支持固定高度（如"500px"）或百分比（如"100%"）',
        required: false,
        type: 'String',
        example: ':height="tableConfig.height"',
        enabledBy: null
      },
      {
        key: 'handlePageChange',
        name: ':handlePageChange',
        description: '页码变化回调，参数为新的页码，在此重新加载数据',
        required: true,
        type: 'Function',
        example: ':handlePageChange="tableConfig.handlePageChange"',
        enabledBy: null
      },
      {
        key: 'handleSizeChange',
        name: ':handleSizeChange',
        description: '每页条数变化回调，参数为新的每页条数',
        required: true,
        type: 'Function',
        example: ':handleSizeChange="tableConfig.handleSizeChange"',
        enabledBy: null
      }
    ]
  },
  buttons: {
    title: '🔘 顶部按钮属性',
    properties: [
      {
        key: 'handleAdd',
        name: ':handleAdd',
        description: '新增按钮点击事件，通常用于打开新增表单抽屉',
        required: false,
        type: 'Function',
        example: ':handleAdd="tableConfig.handleAdd"',
        enabledBy: 'hasAddButton',
        configLabel: '新增按钮'
      },
      {
        key: 'handleDelete',
        name: ':handleDelete',
        description: '删除按钮点击事件，参数为选中的行数据数组，需配合"列表多选"功能使用',
        required: false,
        type: 'Function',
        example: ':handleDelete="tableConfig.handleDelete"',
        enabledBy: 'hasDeleteButton',
        configLabel: '删除按钮'
      },
      {
        key: 'importApi',
        name: ':importApi',
        description: '导入接口地址，用于Excel文件上传的后端API',
        required: false,
        type: 'String',
        example: ':importApi="/api/import"',
        enabledBy: 'hasImportButton',
        configLabel: '导入按钮'
      },
      {
        key: 'handleImport',
        name: ':handleImport',
        description: '导入成功后的回调函数，参数为导入结果数据，通常在此刷新列表',
        required: false,
        type: 'Function',
        example: ':handleImport="tableConfig.handleImport"',
        enabledBy: 'hasImportButton',
        configLabel: '导入按钮'
      },
      {
        key: 'toolbar-left-slot',
        name: '#toolbar-left',
        description: '工具栏左侧插槽，用于添加自定义顶部按钮或其他内容',
        required: false,
        type: 'Slot',
        example: '<template #toolbar-left>自定义按钮</template>',
        enabledBy: 'hasToolbarSlot',
        configLabel: '顶部按钮插槽'
      }
    ]
  },
  search: {
    title: '🔍 检索条件属性',
    properties: [
      {
        key: 'searchFields',
        name: ':searchFields',
        description: '检索字段配置数组，定义搜索表单的所有字段（输入框、下拉、日期范围等）',
        required: false,
        type: 'Array',
        example: ':searchFields="tableConfig.searchFields"',
        enabledBy: null
      },
      {
        key: 'searchFieldsNumber',
        name: ':searchFieldsNumber',
        description: '默认显示的检索字段数量，超出部分折叠，点击"展开"按钮显示全部',
        required: false,
        type: 'Number',
        example: ':searchFieldsNumber="2"',
        enabledBy: null
      },
      {
        key: 'handleSearch',
        name: ':handleSearch',
        description: '搜索按钮点击回调，参数为搜索表单数据对象，在此调用接口加载数据',
        required: true,
        type: 'Function',
        example: ':handleSearch="tableConfig.handleSearch"',
        enabledBy: null
      },
      {
        key: 'handleReset',
        name: ':handleReset',
        description: '重置按钮点击回调，用于清空搜索条件并重新加载数据',
        required: true,
        type: 'Function',
        example: ':handleReset="tableConfig.handleReset"',
        enabledBy: null
      },
      {
        key: 'search-extra-slot',
        name: '#search-extra',
        description: '检索条件额外插槽，用于添加自定义检索字段（如特殊的筛选器）',
        required: false,
        type: 'Slot',
        example: '<template #search-extra>自定义检索</template>',
        enabledBy: 'hasSearchSlot',
        configLabel: '检索条件插槽'
      }
    ]
  },
  headers: {
    title: '📊 表头配置属性',
    properties: [
      {
        key: 'handleSelectionChange',
        name: ':handleSelectionChange',
        description: '表格多选变化回调，参数为当前选中的行数据数组，用于获取用户选中的数据',
        required: false,
        type: 'Function',
        example: ':handleSelectionChange="tableConfig.handleSelectionChange"',
        enabledBy: 'hasSelection',
        configLabel: '列表多选'
      },
      {
        key: 'draggable',
        name: ':draggable',
        description: '是否启用拖拽排序功能，启用后可以通过拖动行来调整顺序',
        required: false,
        type: 'Boolean',
        example: ':draggable="true"',
        enabledBy: 'draggable',
        configLabel: '拖拽排序'
      },
      {
        key: 'handleRowDrag',
        name: ':handleRowDrag',
        description: '拖拽完成回调，参数包含 {row, oldIndex, newIndex, data}，data为排序后的完整数据',
        required: false,
        type: 'Function',
        example: ':handleRowDrag="tableConfig.handleRowDrag"',
        enabledBy: 'draggable',
        configLabel: '拖拽排序'
      },
      {
        key: 'expandable',
        name: ':expandable',
        description: '是否启用展开行功能，启用后每行前面会有展开图标',
        required: false,
        type: 'Boolean',
        example: ':expandable="true"',
        enabledBy: 'expandable',
        configLabel: '展开行'
      },
      {
        key: 'handleExpandChange',
        name: ':handleExpandChange',
        description: '展开行变化回调，参数为 (row, expandedRows)，row为当前操作的行，expandedRows为所有已展开的行',
        required: false,
        type: 'Function',
        example: ':handleExpandChange="tableConfig.handleTableExpand"',
        enabledBy: 'expandable',
        configLabel: '展开行'
      },
      {
        key: 'expand-slot',
        name: '#expand',
        description: '展开行插槽，用于自定义展开后显示的内容区域',
        required: false,
        type: 'Slot',
        example: '<template #expand="{ row }">展开内容</template>',
        enabledBy: 'expandable',
        configLabel: '展开行'
      },
      {
        key: 'column-slot',
        name: '#[slotName]',
        description: '自定义列插槽，slotName 为表头配置中的 slotName，用于自定义某一列的显示内容（如添加图标、按钮等）',
        required: false,
        type: 'Slot',
        example: '<template #name="{ row }">{{ row.name }}</template>',
        enabledBy: null,
        configLabel: null
      }
    ]
  },
  actions: {
    title: '⚙️ 操作列属性',
    properties: [
      {
        key: 'rowActions',
        name: ':rowActions',
        description: '操作列按钮配置数组，每个按钮包含 key(唯一标识)、label(显示文字)、type(按钮类型)',
        required: false,
        type: 'Array',
        example: ':rowActions="tableConfig.rowActions"',
        enabledBy: 'hasRowActions',
        configLabel: '是否需要操作列'
      },
      {
        key: 'rowActionsWidth',
        name: ':rowActionsWidth',
        description: '操作列宽度，留空则根据按钮数量自动计算，建议每个按钮预留60-80px',
        required: false,
        type: 'Number',
        example: ':rowActionsWidth="150"',
        enabledBy: 'hasRowActions',
        configLabel: '是否需要操作列'
      },
      {
        key: 'rowActionsFixed',
        name: ':rowActionsFixed',
        description: '操作列固定位置，left(左侧固定)、right(右侧固定)，建议固定在右侧',
        required: false,
        type: 'String',
        example: ':rowActionsFixed="right"',
        enabledBy: 'hasRowActions',
        configLabel: '是否需要操作列'
      },
      {
        key: 'handleRowAction',
        name: ':handleRowAction',
        description: '行操作按钮点击回调，参数为 (actionKey, row)，actionKey为按钮key，row为当前行数据',
        required: false,
        type: 'Function',
        example: ':handleRowAction="tableConfig.handleRowAction"',
        enabledBy: 'hasRowActions',
        configLabel: '是否需要操作列'
      }
    ]
  },
  drawer: {
    title: '📝 抽屉表单属性（AddReuse 组件）',
    properties: [
      {
        key: 'drawer-visible',
        name: 'v-model:visible',
        description: '抽屉显示状态，控制抽屉的打开和关闭',
        required: true,
        type: 'Boolean',
        example: 'v-model:visible="drawerVisible"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'form-config',
        name: ':form-config',
        description: '表单字段配置数组，定义表单的所有字段及其属性（类型、校验规则、选项等）',
        required: true,
        type: 'Array',
        example: ':form-config="drawerConfig.formConfig"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'form-data',
        name: ':form-data',
        description: '表单数据对象，包含所有字段的值，新增时为初始值，编辑时填充当前行数据',
        required: true,
        type: 'Object',
        example: ':form-data="drawerConfig.formData"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'mode',
        name: ':mode',
        description: '表单模式：add(新增)/edit(编辑)/detail(详情)，不同模式下表单字段的可编辑状态不同',
        required: false,
        type: 'String',
        example: ':mode="drawerConfig.mode"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'title',
        name: ':title',
        description: '抽屉标题，通常根据模式动态设置（如"新增用户"、"编辑用户"）',
        required: false,
        type: 'String',
        example: ':title="drawerConfig.title"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'on-confirm',
        name: ':on-confirm',
        description: '确认按钮点击回调，参数为表单数据，需在此处理新增/编辑的业务逻辑和接口调用',
        required: true,
        type: 'Function',
        example: ':on-confirm="drawerConfig.handleConfirm"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'on-cancel',
        name: ':on-cancel',
        description: '取消按钮点击回调，用于关闭抽屉前的额外处理（如确认是否放弃修改）',
        required: false,
        type: 'Function',
        example: ':on-cancel="drawerConfig.handleCancel"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'confirm-button-text',
        name: 'confirm-button-text',
        description: '确认按钮显示文字，可自定义（如"保存"、"提交"、"确定"）',
        required: false,
        type: 'String',
        example: 'confirm-button-text="确定"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      },
      {
        key: 'cancel-button-text',
        name: 'cancel-button-text',
        description: '取消按钮显示文字，可自定义',
        required: false,
        type: 'String',
        example: 'cancel-button-text="取消"',
        enabledBy: 'hasDrawerForm',
        configLabel: '是否需要抽屉表单'
      }
    ]
  },
  detail: {
    title: '📄 详情组件属性（SimpleDetail 组件）',
    properties: [
      {
        key: 'detail-ref',
        name: 'ref="detailRef"',
        description: '详情组件引用，用于在代码中调用 show 方法显示详情',
        required: true,
        type: 'Ref',
        example: 'ref="detailRef"',
        enabledBy: 'hasDetailAction',
        configLabel: '详情按钮'
      },
      {
        key: 'detail-title',
        name: 'title',
        description: '详情弹窗标题',
        required: false,
        type: 'String',
        example: 'title="详情"',
        enabledBy: 'hasDetailAction',
        configLabel: '详情按钮'
      },
      {
        key: 'detail-options',
        name: ':options',
        description: '详情字段配置数组，通常直接使用表头配置（tableConfig.headers），展示所有字段信息',
        required: true,
        type: 'Array',
        example: ':options="tableConfig.headers"',
        enabledBy: 'hasDetailAction',
        configLabel: '详情按钮'
      },
      {
        key: 'detail-show-method',
        name: 'detailRef.value.show(row)',
        description: '显示详情的方法调用，参数为行数据，通常在 handleRowAction 中调用',
        required: false,
        type: 'Method',
        example: 'detailRef.value.show(row)',
        enabledBy: 'hasDetailAction',
        configLabel: '详情按钮'
      }
    ]
  }
}

/**
 * 获取指定配置下已启用的属性列表
 * @param {Object} config - 配置对象
 * @returns {Array} 已启用的属性列表
 */
export function getEnabledProperties(config) {
  const enabled = []
  
  Object.values(propertyDocs).forEach(category => {
    category.properties.forEach(prop => {
      if (!prop.enabledBy || config[prop.enabledBy]) {
        enabled.push({
          ...prop,
          category: category.title,
          isEnabled: !prop.enabledBy || config[prop.enabledBy]
        })
      }
    })
  })
  
  return enabled
}

/**
 * 获取所有属性列表（按分类）
 * @param {Object} config - 配置对象，用于标记哪些属性已启用
 * @returns {Array} 分类后的属性列表
 */
export function getAllPropertiesByCategory(config) {
  return Object.values(propertyDocs).map(category => ({
    title: category.title,
    properties: category.properties.map(prop => ({
      ...prop,
      isEnabled: !prop.enabledBy || config[prop.enabledBy]
    }))
  }))
}

/**
 * 搜索属性
 * @param {String} keyword - 搜索关键词
 * @param {Object} config - 配置对象
 * @returns {Array} 搜索结果
 */
export function searchProperties(keyword, config) {
  if (!keyword) return getAllPropertiesByCategory(config)
  
  const lowerKeyword = keyword.toLowerCase()
  const results = []
  
  Object.values(propertyDocs).forEach(category => {
    const matchedProps = category.properties.filter(prop => {
      return (
        prop.name.toLowerCase().includes(lowerKeyword) ||
        prop.description.toLowerCase().includes(lowerKeyword) ||
        (prop.configLabel && prop.configLabel.includes(keyword)) ||
        prop.key.toLowerCase().includes(lowerKeyword)
      )
    }).map(prop => ({
      ...prop,
      isEnabled: !prop.enabledBy || config[prop.enabledBy]
    }))
    
    if (matchedProps.length > 0) {
      results.push({
        title: category.title,
        properties: matchedProps
      })
    }
  })
  
  return results
}
