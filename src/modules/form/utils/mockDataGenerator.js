/**
 * 模拟数据生成器
 * 根据字段配置自动生成模拟数据
 */

/**
 * 根据字段配置生成模拟数据
 * @param {Object} config - 配置对象
 * @param {number} count - 生成数据条数
 * @returns {Array} 模拟数据数组
 */
export function generateMockData(config, count = 5) {
  const data = []
  const listFields = config.fields.filter(f => f.scenes.includes('list'))
  
  for (let i = 1; i <= count; i++) {
    const row = { id: i }
    
    listFields.forEach(field => {
      row[field.prop] = generateFieldValue(field, i)
    })
    
    data.push(row)
  }
  
  return data
}

/**
 * 根据字段类型生成对应的模拟值
 * @param {Object} field - 字段配置
 * @param {number} index - 索引（用于生成不同值）
 * @returns {any} 模拟值
 */
function generateFieldValue(field, index) {
  const { prop, label, table, form } = field
  
  // 如果有枚举配置，从枚举中随机选择
  if (table.useDict && table.dictItems && table.dictItems.length > 0) {
    const randomIndex = index % table.dictItems.length
    return table.dictItems[randomIndex].value
  }
  
  // 根据字段名生成特定值
  if (prop.includes('name') || prop.includes('Name')) {
    const names = ['张三', '李四', '王五', '赵六', '钱七']
    return names[index % names.length]
  }
  
  if (prop.includes('title') || prop.includes('Title')) {
    return `${label || '标题'}示例${index}`
  }
  
  if (prop.includes('phone') || prop.includes('Phone')) {
    return `138${String(index).padStart(8, '0')}`
  }
  
  if (prop.includes('email') || prop.includes('Email')) {
    return `user${index}@example.com`
  }
  
  if (prop.includes('status') || prop.includes('Status')) {
    return index % 2 === 0 ? '1' : '0'
  }
  
  if (prop.includes('creator') || prop.includes('Creator')) {
    const creators = ['管理员', '张三', '李四', '王五']
    return creators[index % creators.length]
  }
  
  if (prop.includes('time') || prop.includes('Time') || prop.includes('date') || prop.includes('Date') || prop.includes('At')) {
    const date = new Date()
    date.setDate(date.getDate() - index)
    return date.toISOString().split('T')[0] + ' ' + date.toTimeString().split(' ')[0]
  }
  
  if (prop.includes('count') || prop.includes('Count') || prop.includes('num') || prop.includes('Num')) {
    return index * 10
  }
  
  if (prop.includes('amount') || prop.includes('Amount') || prop.includes('price') || prop.includes('Price')) {
    return (Math.random() * 1000).toFixed(2)
  }
  
  if (prop.includes('percent') || prop.includes('Percent') || prop.includes('rate') || prop.includes('Rate')) {
    return (Math.random() * 100).toFixed(1)
  }
  
  if (prop.includes('department') || prop.includes('Department')) {
    const depts = ['技术部', '产品部', '运营部', '设计部']
    return depts[index % depts.length]
  }
  
  if (prop.includes('category') || prop.includes('Category')) {
    const categories = ['分类一', '分类二', '分类三']
    return categories[index % categories.length]
  }
  
  if (prop.includes('address') || prop.includes('Address')) {
    return `北京市朝阳区示例街道${index}号`
  }
  
  if (prop.includes('url') || prop.includes('Url') || prop.includes('link') || prop.includes('Link')) {
    return `https://example.com/page${index}`
  }
  
  if (prop.includes('ip') || prop.includes('IP')) {
    return `192.168.1.${index}`
  }
  
  if (prop.includes('port') || prop.includes('Port')) {
    return 8000 + index
  }
  
  if (prop.includes('version') || prop.includes('Version')) {
    return `1.${index}.0`
  }
  
  if (table.multiTooltips) {
    return [`标签${index}-1`, `标签${index}-2`, `标签${index}-3`]
  }
  
  // 根据表单类型生成
  if (form) {
    switch (form.type) {
      case 'input-number':
        return index * 10
      case 'switch':
        return index % 2 === 0
      case 'select':
      case 'radio':
        if (form.options && form.options.length > 0) {
          const randomIndex = index % form.options.length
          return form.options[randomIndex].value
        }
        break
      case 'select-multiple':
      case 'checkbox':
        if (form.options && form.options.length > 0) {
          return [form.options[0].value]
        }
        return []
      case 'date-picker':
      case 'datetime-picker':
        const date = new Date()
        date.setDate(date.getDate() - index)
        return date.toISOString().split('T')[0]
    }
  }
  
  // 默认返回示例文本
  return `${label || prop}示例${index}`
}

/**
 * 生成模拟的搜索表单数据
 * @param {Array} searchFields - 搜索字段配置
 * @returns {Object} 模拟搜索数据
 */
export function generateMockSearchData(searchFields) {
  const searchData = {}
  
  searchFields.forEach(field => {
    switch (field.type) {
      case 'input':
      case 'number':
        searchData[field.prop] = ''
        break
      case 'select':
        searchData[field.prop] = field.options?.[0]?.value || ''
        break
      case 'select-multiple':
      case 'tag-input':
        searchData[field.prop] = []
        break
      case 'date':
      case 'date-range':
        searchData[field.prop] = null
        break
      default:
        searchData[field.prop] = ''
    }
  })
  
  return searchData
}
