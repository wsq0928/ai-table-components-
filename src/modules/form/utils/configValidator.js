/**
 * 配置智能检查器
 * 检查配置的合理性并提供优化建议
 */

/**
 * 检查配置并返回建议
 * @param {Object} config - 配置对象
 * @returns {Array} 建议列表
 */
export function validateConfig(config) {
  const suggestions = []
  
  // 1. 检查是否有字段
  if (config.fields.length === 0) {
    suggestions.push({
      type: 'error',
      level: 'high',
      title: '缺少字段配置',
      message: '请至少添加一个字段',
      action: '点击底部"添加字段"或"从模板添加"按钮'
    })
    return suggestions
  }
  
  // 2. 检查是否有列表字段
  const listFields = config.fields.filter(f => f.scenes.includes('list'))
  if (listFields.length === 0) {
    suggestions.push({
      type: 'error',
      level: 'high',
      title: '缺少列表字段',
      message: '没有勾选"列表"场景的字段，列表将无法显示',
      action: '请为至少一个字段勾选"列表"场景'
    })
  }
  
  // 3. 检查是否有表单字段但没有编辑按钮
  const formFields = config.fields.filter(f => f.scenes.includes('form'))
  if (formFields.length > 0 && !config.hasEditAction) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '建议启用编辑按钮',
      message: '你配置了表单字段，但未启用"编辑"按钮',
      action: '在"操作列配置"中勾选"编辑按钮"'
    })
  }
  
  // 4. 检查是否有详情字段但没有详情按钮
  const detailFields = config.fields.filter(f => f.scenes.includes('detail'))
  if (detailFields.length > 0 && !config.hasDetailAction) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '建议启用详情按钮',
      message: '你配置了详情字段，但未启用"详情"按钮',
      action: '在"操作列配置"中勾选"详情按钮"'
    })
  }
  
  // 5. 检查列表字段是否过多
  if (listFields.length > 8) {
    suggestions.push({
      type: 'info',
      level: 'low',
      title: '列表字段较多',
      message: `当前有 ${listFields.length} 个列表字段，可能导致表格过宽`,
      action: '建议：1) 减少列表字段数量，或 2) 使用"表头配置"功能让用户自定义显示列'
    })
  }
  
  // 6. 检查是否有必填字段但没有新增按钮
  const requiredFormFields = formFields.filter(f => f.form.required)
  if (requiredFormFields.length > 0 && !config.hasAddButton) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '建议启用新增按钮',
      message: '你配置了必填的表单字段，但未启用"新增"按钮',
      action: '在"顶部按钮配置"中勾选"新增按钮"'
    })
  }
  
  // 7. 检查删除按钮是否需要多选
  if (config.hasDeleteButton && !config.hasSelection) {
    suggestions.push({
      type: 'info',
      level: 'low',
      title: '批量删除需要多选',
      message: '删除按钮通常配合"列表多选"功能使用',
      action: '建议在"字段配置"中勾选"列表多选"'
    })
  }
  
  // 8. 检查是否有重复的字段名
  const propCounts = {}
  config.fields.forEach(field => {
    if (field.prop) {
      propCounts[field.prop] = (propCounts[field.prop] || 0) + 1
    }
  })
  
  const duplicateProps = Object.keys(propCounts).filter(prop => propCounts[prop] > 1)
  if (duplicateProps.length > 0) {
    suggestions.push({
      type: 'error',
      level: 'high',
      title: '字段名重复',
      message: `以下字段名重复：${duplicateProps.join('、')}`,
      action: '请修改重复的字段名，确保每个字段名唯一'
    })
  }
  
  // 9. 检查是否有空字段名
  const emptyPropFields = config.fields.filter(f => !f.prop || f.prop.trim() === '')
  if (emptyPropFields.length > 0) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '存在空字段名',
      message: `有 ${emptyPropFields.length} 个字段未设置字段名`,
      action: '请为所有字段设置字段名（prop）'
    })
  }
  
  // 10. 检查是否有空标签
  const emptyLabelFields = config.fields.filter(f => !f.label || f.label.trim() === '')
  if (emptyLabelFields.length > 0) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '存在空标签',
      message: `有 ${emptyLabelFields.length} 个字段未设置显示标签`,
      action: '请为所有字段设置显示标签（label）'
    })
  }
  
  // 11. 性能优化建议
  if (listFields.some(f => f.table.width === null || f.table.width === 0)) {
    const autoWidthCount = listFields.filter(f => !f.table.width).length
    if (autoWidthCount > 3) {
      suggestions.push({
        type: 'info',
        level: 'low',
        title: '性能优化建议',
        message: `有 ${autoWidthCount} 个字段未设置固定宽度，可能影响表格渲染性能`,
        action: '建议为列表字段设置固定宽度（width）'
      })
    }
  }
  
  // 12. 检查搜索条件
  const searchFields = config.fields.filter(f => f.scenes.includes('search'))
  if (searchFields.length === 0 && listFields.length > 3) {
    suggestions.push({
      type: 'info',
      level: 'low',
      title: '建议添加检索条件',
      message: '列表字段较多，建议为部分字段勾选"检索"场景，方便用户筛选数据',
      action: '在字段配置中为常用字段勾选"检索"场景'
    })
  }
  
  // 13. 检查分页
  const hasFormFields = formFields.length > 0
  if (hasFormFields && (!config.hasAddButton && !config.hasEditAction)) {
    suggestions.push({
      type: 'warning',
      level: 'medium',
      title: '表单字段未使用',
      message: '配置了表单字段但未启用新增或编辑功能',
      action: '建议启用"新增按钮"或"编辑按钮"'
    })
  }
  
  return suggestions
}

/**
 * 获取配置评分
 * @param {Object} config - 配置对象
 * @returns {Object} 评分结果
 */
export function getConfigScore(config) {
  const suggestions = validateConfig(config)
  const errors = suggestions.filter(s => s.type === 'error')
  const warnings = suggestions.filter(s => s.type === 'warning')
  const infos = suggestions.filter(s => s.type === 'info')
  
  // 计算分数（满分100）
  let score = 100
  score -= errors.length * 20  // 错误扣20分
  score -= warnings.length * 10  // 警告扣10分
  score -= infos.length * 5  // 提示扣5分
  score = Math.max(0, score)
  
  let level = '优秀'
  let color = 'success'
  if (score < 60) {
    level = '需改进'
    color = 'danger'
  } else if (score < 80) {
    level = '良好'
    color = 'warning'
  }
  
  return {
    score,
    level,
    color,
    errors: errors.length,
    warnings: warnings.length,
    infos: infos.length,
    total: suggestions.length
  }
}
