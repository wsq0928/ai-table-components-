/**
 * 字段预设模板库
 * 提供常用的字段配置模板，快速添加字段
 */

export const fieldTemplates = [
  // === 基础信息类 ===
  {
    id: 'name',
    name: '姓名',
    icon: '👤',
    category: '基础信息',
    config: {
      prop: 'name',
      label: '姓名',
      scenes: ['list', 'form', 'search', 'detail'],
      table: {
        width: 120,
        minWidth: null,
        align: 'left',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input',
        placeholder: '请输入姓名',
        required: true,
        maxlength: 20,
        validator: 'name'
      },
      search: {
        type: 'input',
        placeholder: '请输入姓名',
        options: []
      },
      detail: {}
    }
  },
  
  {
    id: 'title',
    name: '标题',
    icon: '📝',
    category: '基础信息',
    config: {
      prop: 'title',
      label: '标题',
      scenes: ['list', 'form', 'search', 'detail'],
      table: {
        width: 200,
        minWidth: null,
        align: 'left',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input',
        placeholder: '请输入标题',
        required: true,
        maxlength: 50
      },
      search: {
        type: 'input',
        placeholder: '请输入标题',
        options: []
      },
      detail: {}
    }
  },

  {
    id: 'description',
    name: '描述',
    icon: '📄',
    category: '基础信息',
    config: {
      prop: 'description',
      label: '描述',
      scenes: ['form', 'detail'],
      table: {
        width: 200,
        minWidth: null,
        align: 'left',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'textarea',
        placeholder: '请输入描述',
        required: false,
        maxlength: 200
      },
      detail: {}
    }
  },

  {
    id: 'remark',
    name: '备注',
    icon: '📋',
    category: '基础信息',
    config: {
      prop: 'remark',
      label: '备注',
      scenes: ['detail', 'form'],
      table: {
        width: 200,
        minWidth: null,
        align: 'left',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'textarea',
        placeholder: '请输入备注',
        required: false,
        maxlength: 500
      },
      detail: {}
    }
  },

  // === 状态类 ===
  {
    id: 'status',
    name: '状态',
    icon: '🔵',
    category: '状态类',
    config: {
      prop: 'status',
      label: '状态',
      scenes: ['list', 'form', 'search', 'detail'],
      table: {
        width: 100,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: true,
        dictItems: [
          { label: '启用', value: '1', type: 'success' },
          { label: '禁用', value: '0', type: 'danger' }
        ],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'radio',
        placeholder: '',
        required: true,
        options: [
          { label: '启用', value: '1' },
          { label: '禁用', value: '0' }
        ]
      },
      search: {
        type: 'select',
        placeholder: '请选择状态',
        options: [
          { label: '启用', value: '1' },
          { label: '禁用', value: '0' }
        ]
      },
      detail: {}
    }
  },

  {
    id: 'isEnabled',
    name: '是否启用',
    icon: '🟢',
    category: '状态类',
    config: {
      prop: 'isEnabled',
      label: '是否启用',
      scenes: ['list', 'form'],
      table: {
        width: 100,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'switch',
        placeholder: '',
        required: false,
        activeText: '启用',
        inactiveText: '禁用'
      },
      detail: {}
    }
  },

  // === 时间类 ===
  {
    id: 'createdAt',
    name: '创建时间',
    icon: '🕐',
    category: '时间类',
    config: {
      prop: 'createdAt',
      label: '创建时间',
      scenes: ['list', 'search', 'detail'],
      table: {
        width: 180,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: true,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'datetime-picker',
        placeholder: '请选择创建时间',
        required: false
      },
      search: {
        type: 'date-range',
        placeholder: '请选择时间范围',
        options: []
      },
      detail: {}
    }
  },

  {
    id: 'updatedAt',
    name: '更新时间',
    icon: '🕑',
    category: '时间类',
    config: {
      prop: 'updatedAt',
      label: '更新时间',
      scenes: ['list', 'detail'],
      table: {
        width: 180,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: true,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'datetime-picker',
        placeholder: '请选择更新时间',
        required: false
      },
      detail: {}
    }
  },

  // === 用户相关 ===
  {
    id: 'creator',
    name: '创建人',
    icon: '👨',
    category: '用户相关',
    config: {
      prop: 'creator',
      label: '创建人',
      scenes: ['list', 'detail'],
      table: {
        width: 120,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input',
        placeholder: '请输入创建人',
        required: false
      },
      detail: {}
    }
  },

  {
    id: 'phone',
    name: '手机号',
    icon: '📱',
    category: '用户相关',
    config: {
      prop: 'phone',
      label: '手机号',
      scenes: ['list', 'form', 'search', 'detail'],
      table: {
        width: 130,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input',
        placeholder: '请输入手机号',
        required: true,
        validator: 'phone'
      },
      search: {
        type: 'input',
        placeholder: '请输入手机号',
        options: []
      },
      detail: {}
    }
  },

  {
    id: 'email',
    name: '邮箱',
    icon: '📧',
    category: '用户相关',
    config: {
      prop: 'email',
      label: '邮箱',
      scenes: ['list', 'form', 'detail'],
      table: {
        width: 180,
        minWidth: null,
        align: 'left',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input',
        placeholder: '请输入邮箱',
        required: false,
        validator: 'email'
      },
      detail: {}
    }
  },

  // === 分类类 ===
  {
    id: 'category',
    name: '分类',
    icon: '📂',
    category: '分类类',
    config: {
      prop: 'category',
      label: '分类',
      scenes: ['list', 'form', 'detail'],
      table: {
        width: 120,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'select',
        placeholder: '请选择分类',
        required: true,
        options: [
          { label: '分类一', value: '1' },
          { label: '分类二', value: '2' },
          { label: '分类三', value: '3' }
        ]
      },
      detail: {}
    }
  },

  {
    id: 'department',
    name: '部门',
    icon: '🏢',
    category: '分类类',
    config: {
      prop: 'department',
      label: '部门',
      scenes: ['list', 'form', 'search', 'detail'],
      table: {
        width: 150,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: false,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'select',
        placeholder: '请选择部门',
        required: true,
        options: [
          { label: '技术部', value: 'tech' },
          { label: '产品部', value: 'product' },
          { label: '运营部', value: 'operation' }
        ]
      },
      search: {
        type: 'select',
        placeholder: '请选择部门',
        options: [
          { label: '技术部', value: 'tech' },
          { label: '产品部', value: 'product' },
          { label: '运营部', value: 'operation' }
        ]
      },
      detail: {}
    }
  },

  // === 数字类 ===
  {
    id: 'sort',
    name: '排序',
    icon: '🔢',
    category: '数字类',
    config: {
      prop: 'sort',
      label: '排序',
      scenes: ['list', 'form'],
      table: {
        width: 100,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: true,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input-number',
        placeholder: '请输入排序值',
        required: false,
        min: 0,
        max: 9999
      },
      detail: {}
    }
  },

  {
    id: 'count',
    name: '数量',
    icon: '💯',
    category: '数字类',
    config: {
      prop: 'count',
      label: '数量',
      scenes: ['list', 'form', 'detail'],
      table: {
        width: 100,
        minWidth: null,
        align: 'center',
        fixed: null,
        sortable: true,
        multiTooltips: false,
        useDict: false,
        dictItems: [],
        useSlot: false,
        slotName: ''
      },
      form: {
        type: 'input-number',
        placeholder: '请输入数量',
        required: true,
        min: 0
      },
      detail: {}
    }
  }
]

/**
 * 按分类分组字段模板
 * @returns {Object} 分类后的模板对象
 */
export function getTemplatesByCategory() {
  const categories = {}
  
  fieldTemplates.forEach(template => {
    if (!categories[template.category]) {
      categories[template.category] = []
    }
    categories[template.category].push(template)
  })
  
  return categories
}

/**
 * 根据ID获取字段模板
 * @param {string} id - 模板ID
 * @returns {Object|null} 字段配置对象
 */
export function getTemplateById(id) {
  const template = fieldTemplates.find(t => t.id === id)
  return template ? JSON.parse(JSON.stringify(template.config)) : null
}

/**
 * 搜索字段模板
 * @param {string} keyword - 搜索关键词
 * @returns {Array} 匹配的模板列表
 */
export function searchTemplates(keyword) {
  if (!keyword) return fieldTemplates
  
  const lowerKeyword = keyword.toLowerCase()
  return fieldTemplates.filter(template => {
    return (
      template.name.toLowerCase().includes(lowerKeyword) ||
      template.config.prop.toLowerCase().includes(lowerKeyword) ||
      template.category.includes(keyword)
    )
  })
}
