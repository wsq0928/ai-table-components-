/**
 * 组件文档数据
 * 包含所有组件的详细文档说明
 */

export const componentsDoc = [
  {
    name: '表单字段配置说明',
    icon: '📋',
    description: '详细的表单字段配置参数说明，包含所有可用的属性和配置项。',
    formFieldConfig: {
      description: '表单字段配置对象包含以下属性',
      properties: [
        { name: 'prop', type: 'String', required: true, description: '字段名，对应数据对象的属性', example: 'prop: "name"' },
        { name: 'label', type: 'String', required: true, description: '字段标签，显示在表单项前面', example: 'label: "姓名"' },
        { name: 'type', type: 'String', required: true, description: '表单控件类型，见下方"表单类型列表"', example: 'type: "input"' },
        { name: 'placeholder', type: 'String', required: false, description: '占位符文本', example: 'placeholder: "请输入姓名"' },
        { name: 'required', type: 'Boolean', required: false, description: '是否必填', example: 'required: true' },
        { name: 'validator', type: 'String', required: false, description: '内置校验规则名，见下方"校验规则列表"', example: 'validator: "phone"' },
        { name: 'maxlength', type: 'Number', required: false, description: '最大字符长度（input、textarea）', example: 'maxlength: 50' },
        { name: 'min', type: 'Number', required: false, description: '最小值（input-number）', example: 'min: 0' },
        { name: 'max', type: 'Number', required: false, description: '最大值（input-number）', example: 'max: 100' },
        { name: 'options', type: 'Array', required: false, description: '选项数组（select、radio、checkbox），格式见下方"Options模板"', example: 'options: [{ label: "选项一", value: "1" }]' },
        { name: 'activeText', type: 'String', required: false, description: '开关激活文本（switch）', example: 'activeText: "启用"' },
        { name: 'inactiveText', type: 'String', required: false, description: '开关未激活文本（switch）', example: 'inactiveText: "禁用"' },
        { name: 'prependText', type: 'String', required: false, description: '前缀文本（composite-input）', example: 'prependText: "http://"' },
        { name: 'appendText', type: 'String', required: false, description: '后缀文本（composite-input）', example: 'appendText: ".com"' }
      ]
    },
    formFieldTypes: [
      { value: 'input', label: '单行文本', description: '普通输入框', config: 'placeholder, maxlength, validator' },
      { value: 'textarea', label: '多行文本', description: '文本域', config: 'placeholder, maxlength, rows' },
      { value: 'input-number', label: '数字输入', description: '数字输入框', config: 'min, max, step, placeholder' },
      { value: 'select', label: '下拉单选', description: '下拉选择', config: 'options, placeholder' },
      { value: 'select-multiple', label: '下拉多选', description: '多选下拉', config: 'options, placeholder' },
      { value: 'radio', label: '单选框组', description: '单选按钮', config: 'options' },
      { value: 'checkbox', label: '多选框组', description: '多选按钮', config: 'options' },
      { value: 'date-picker', label: '日期选择', description: '日期选择器', config: 'placeholder, format, valueFormat' },
      { value: 'time-picker', label: '时间选择', description: '时间选择器', config: 'placeholder, format, valueFormat' },
      { value: 'datetime-picker', label: '日期时间', description: '日期时间选择器', config: 'placeholder' },
      { value: 'cascader', label: '级联选择', description: '级联选择器', config: 'options（树形）, placeholder' },
      { value: 'tree-select', label: '树形选择', description: '树形选择器', config: 'treeData, placeholder, multiple' },
      { value: 'transfer', label: '穿梭框', description: '穿梭框组件', config: 'transferData, titles, buttonTexts' },
      { value: 'upload', label: '文件上传', description: '文件上传', config: 'uploadProps（action, headers, limit等）' },
      { value: 'switch', label: '开关', description: '开关组件', config: 'activeText, inactiveText' },
      { value: 'composite-input', label: '复合输入', description: '带前后缀输入框', config: 'prependText, appendText, placeholder' }
    ],
    validators: [
      { value: 'name', label: '名称校验', description: '2-20位中英文、数字、下划线、横杠', example: '张三_abc-123' },
      { value: 'phone', label: '手机号', description: '11位手机号码', example: '13800138000' },
      { value: 'email', label: '邮箱', description: '邮箱地址格式', example: 'user@example.com' },
      { value: 'ip', label: 'IP地址', description: 'IPv4地址格式', example: '192.168.1.1' },
      { value: 'mac', label: 'MAC地址', description: 'MAC地址格式', example: '00:1A:2B:3C:4D:5E' },
      { value: 'port', label: '端口号', description: '端口号1-65535', example: '8080' },
      { value: 'url', label: '网址', description: '网站地址格式', example: 'https://example.com' },
      { value: 'domain', label: '域名', description: '域名格式', example: 'example.com' },
      { value: 'username', label: '用户名', description: '字母开头，4-16位字母数字下划线', example: 'admin123' },
      { value: 'code', label: '编码', description: '大写字母、数字、下划线或横杠', example: 'USER_CODE_001' },
      { value: 'idCard', label: '身份证号', description: '18位身份证号码', example: '110101199001011234' },
      { value: 'bankCard', label: '银行卡号', description: '16-19位银行卡号', example: '6222021234567890123' },
      { value: 'positiveInt', label: '正整数', description: '大于0的整数', example: '123' },
      { value: 'amount', label: '金额', description: '金额格式，最多2位小数', example: '99.99' },
      { value: 'percentage', label: '百分比', description: '0-100的百分比', example: '99.5' },
      { value: 'version', label: '版本号', description: 'x.x.x格式版本号', example: '1.0.0' },
      { value: 'chineseName', label: '中文姓名', description: '2-10位中文', example: '张三' },
      { value: 'windowsPath', label: 'Windows路径', description: 'Windows文件路径', example: 'C:\\Users\\Admin' },
      { value: 'linuxPath', label: 'Linux路径', description: 'Linux路径格式', example: '/home/user' }
    ],
    optionsTemplate: {
      description: '下拉选择（select）、单选框（radio）、多选框（checkbox）需要配置options数组',
      format: '[ { label: "显示文本", value: "实际值" }, ... ]',
      example: `options: [
  { label: "选项一", value: "1" },
  { label: "选项二", value: "2" },
  { label: "选项三", value: "3" }
]`
    }
  },
  {
    name: 'AiTableModules',
    icon: '📊',
    description: '核心列表组件，集成搜索、表格、分页、操作等完整功能，提供一站式列表解决方案。',
    props: [
      {
        name: ':data',
        type: 'Array',
        required: true,
        description: '表格数据数组，包含所有行数据',
        example: ':data="tableConfig.data"'
      },
      {
        name: ':headers',
        type: 'Array',
        required: true,
        description: '表头配置数组，定义表格的列结构（字段名、标签、宽度等）',
        example: ':headers="tableConfig.headers"'
      },
      {
        name: ':loading',
        type: 'Boolean',
        required: false,
        default: 'false',
        description: '加载状态，控制表格的loading效果',
        example: ':loading="tableConfig.loading"'
      },
      {
        name: ':pager',
        type: 'Object',
        required: false,
        description: '分页配置对象，包含 current、pageSize、total 属性',
        example: ':pager="{ current: 1, pageSize: 10, total: 100 }"'
      },
      {
        name: ':searchFields',
        type: 'Array',
        required: false,
        description: '搜索字段配置数组，支持 input、select、date-range 等类型',
        example: ':searchFields="tableConfig.searchFields"'
      },
      {
        name: ':rowActions',
        type: 'Array',
        required: false,
        description: '行操作按钮配置数组，每个按钮包含 key、label、type',
        example: ':rowActions="[{ key: \'edit\', label: \'编辑\', type: \'primary\' }]"'
      },
      {
        name: ':handleSearch',
        type: 'Function',
        required: true,
        description: '搜索按钮点击回调，参数为搜索表单数据对象',
        example: ':handleSearch="(params) => console.log(params)"'
      },
      {
        name: ':handleAdd',
        type: 'Function',
        required: false,
        description: '新增按钮点击回调，通常用于打开新增表单',
        example: ':handleAdd="() => drawerVisible = true"'
      },
      {
        name: ':handleDelete',
        type: 'Function',
        required: false,
        description: '批量删除回调，参数为选中的行数据数组',
        example: ':handleDelete="(rows) => deleteRows(rows)"'
      },
      {
        name: ':handleRowAction',
        type: 'Function',
        required: false,
        description: '行操作按钮点击回调，参数为 (actionKey, row)',
        example: ':handleRowAction="(key, row) => handleAction(key, row)"'
      },
      {
        name: ':handleSelectionChange',
        type: 'Function',
        required: false,
        description: '多选变化回调，参数为选中的行数据数组',
        example: ':handleSelectionChange="(selection) => selectedRows = selection"'
      },
      {
        name: ':draggable',
        type: 'Boolean',
        required: false,
        default: 'false',
        description: '是否启用行拖拽排序功能',
        example: ':draggable="true"'
      },
      {
        name: ':expandable',
        type: 'Boolean',
        required: false,
        default: 'false',
        description: '是否启用展开行功能',
        example: ':expandable="true"'
      }
    ],
    slots: [
      {
        name: 'toolbar-left',
        description: '工具栏左侧插槽，用于添加自定义按钮',
        example: '<template #toolbar-left>\n  <el-button>导出</el-button>\n</template>'
      },
      {
        name: 'search-extra',
        description: '搜索区域额外插槽，用于添加自定义搜索条件',
        params: '{ searchForm }',
        example: '<template #search-extra="{ searchForm }">\n  <el-button>高级搜索</el-button>\n</template>'
      },
      {
        name: 'expand',
        description: '展开行内容插槽，自定义展开后显示的内容',
        params: '{ row }',
        example: '<template #expand="{ row }">\n  <div>{{ row.detail }}</div>\n</template>'
      },
      {
        name: '[slotName]',
        description: '自定义列插槽，slotName 为表头配置中的 slotName',
        params: '{ row }',
        example: '<template #name="{ row }">\n  <el-tag>{{ row.name }}</el-tag>\n</template>'
      },
      {
        name: 'actions',
        description: '自定义操作列插槽，完全自定义操作列的内容和样式',
        params: '{ row, data }',
        example: '<template #actions="{ row }">\n  <el-button @click="handleEdit(row)">编辑</el-button>\n</template>'
      },
      {
        name: 'append-column',
        description: '追加列插槽，在操作列之后添加自定义列',
        example: '<template #append-column>\n  <el-table-column label="额外列" />\n</template>'
      },
      {
        name: 'table-footer',
        description: '表格底部插槽，在表格下方、分页上方添加自定义内容',
        example: '<template #table-footer>\n  <div>统计信息</div>\n</template>'
      },
      {
        name: 'pagination-left',
        description: '分页左侧插槽，在分页组件左侧添加自定义内容',
        example: '<template #pagination-left>\n  <el-button>导出</el-button>\n</template>'
      },
      {
        name: 'pagination-right',
        description: '分页右侧插槽，在分页组件右侧添加自定义内容',
        example: '<template #pagination-right>\n  <el-button>刷新</el-button>\n</template>'
      },
      {
        name: 'footer',
        description: '模块底部插槽，在整个模块最底部添加自定义内容',
        example: '<template #footer>\n  <div>页脚信息</div>\n</template>'
      }
    ],
    methods: [
      {
        name: 'getSelectedRows',
        params: '',
        description: '获取当前选中的行数据',
        example: 'tableRef.value.getSelectedRows()'
      },
      {
        name: 'clearSelection',
        params: '',
        description: '清空选中状态',
        example: 'tableRef.value.clearSelection()'
      },
      {
        name: 'refresh',
        params: '',
        description: '刷新列表（重新执行搜索）',
        example: 'tableRef.value.refresh()'
      }
    ]
  },
  {
    name: 'AddReuse',
    icon: '📝',
    description: '通用抽屉表单组件，支持新增、编辑、详情模式，支持20+种表单控件类型。',
    props: [
      {
        name: 'v-model:visible',
        type: 'Boolean',
        required: true,
        description: '抽屉显示状态',
        example: 'v-model:visible="drawerVisible"'
      },
      {
        name: ':form-config',
        type: 'Array',
        required: true,
        description: '表单字段配置数组，每个字段包含 prop、label、type、required 等属性',
        example: ':form-config="formConfig"'
      },
      {
        name: ':form-data',
        type: 'Object',
        required: true,
        description: '表单数据对象，包含所有字段的值',
        example: ':form-data="formData"'
      },
      {
        name: ':mode',
        type: 'String',
        required: false,
        default: 'add',
        description: '表单模式：add(新增)、edit(编辑)、detail(详情)',
        example: ':mode="drawerMode"'
      },
      {
        name: ':title',
        type: 'String',
        required: false,
        description: '抽屉标题',
        example: ':title="新增用户"'
      },
      {
        name: ':on-confirm',
        type: 'Function',
        required: true,
        description: '确认按钮回调，参数为表单数据',
        example: ':on-confirm="async (data) => await saveData(data)"'
      },
      {
        name: ':on-cancel',
        type: 'Function',
        required: false,
        description: '取消按钮回调',
        example: ':on-cancel="() => console.log(\'取消\')"'
      }
    ],
    formFieldTypes: [
      { value: 'input', label: '单行文本', description: '普通输入框，可配置maxlength、placeholder、validator' },
      { value: 'textarea', label: '多行文本', description: '文本域，可配置rows、maxlength、placeholder' },
      { value: 'input-number', label: '数字输入', description: '数字输入框，可配置min、max、step' },
      { value: 'select', label: '下拉单选', description: '下拉选择框，需配置options数组' },
      { value: 'select-multiple', label: '下拉多选', description: '多选下拉框，需配置options数组' },
      { value: 'radio', label: '单选框组', description: '单选按钮组，需配置options数组' },
      { value: 'checkbox', label: '多选框组', description: '多选按钮组，需配置options数组' },
      { value: 'date-picker', label: '日期选择', description: '日期选择器，可配置format、valueFormat' },
      { value: 'time-picker', label: '时间选择', description: '时间选择器，可配置format、valueFormat' },
      { value: 'datetime-picker', label: '日期时间', description: '日期时间选择器' },
      { value: 'cascader', label: '级联选择', description: '级联选择器，需配置options树形数据' },
      { value: 'tree-select', label: '树形选择', description: '树形选择器，需配置treeData' },
      { value: 'transfer', label: '穿梭框', description: '穿梭框组件，需配置transferData' },
      { value: 'upload', label: '文件上传', description: '文件上传组件，需配置uploadProps' },
      { value: 'switch', label: '开关', description: '开关组件，可配置activeText、inactiveText' },
      { value: 'composite-input', label: '复合输入', description: '带前后缀的输入框，可配置prependText、appendText' }
    ],
    validators: [
      { value: 'name', label: '名称校验', description: '2-20位中英文、数字、下划线、横杠', example: '张三_abc-123' },
      { value: 'phone', label: '手机号', description: '11位手机号码', example: '13800138000' },
      { value: 'email', label: '邮箱', description: '邮箱地址格式', example: 'user@example.com' },
      { value: 'ip', label: 'IP地址', description: 'IPv4地址格式', example: '192.168.1.1' },
      { value: 'mac', label: 'MAC地址', description: 'MAC地址格式', example: '00:1A:2B:3C:4D:5E' },
      { value: 'port', label: '端口号', description: '端口号1-65535', example: '8080' },
      { value: 'url', label: '网址', description: '网站地址格式', example: 'https://example.com' },
      { value: 'domain', label: '域名', description: '域名格式', example: 'example.com' },
      { value: 'username', label: '用户名', description: '字母开头，4-16位字母数字下划线', example: 'admin123' },
      { value: 'code', label: '编码', description: '大写字母、数字、下划线或横杠', example: 'USER_CODE_001' },
      { value: 'idCard', label: '身份证号', description: '18位身份证号码', example: '110101199001011234' },
      { value: 'bankCard', label: '银行卡号', description: '16-19位银行卡号', example: '6222021234567890123' },
      { value: 'positiveInt', label: '正整数', description: '大于0的整数', example: '123' },
      { value: 'amount', label: '金额', description: '金额格式，最多2位小数', example: '99.99' },
      { value: 'percentage', label: '百分比', description: '0-100的百分比', example: '99.5' },
      { value: 'version', label: '版本号', description: 'x.x.x格式版本号', example: '1.0.0' },
      { value: 'chineseName', label: '中文姓名', description: '2-10位中文', example: '张三' },
      { value: 'windowsPath', label: 'Windows路径', description: 'Windows文件路径', example: 'C:\\Users\\Admin' },
      { value: 'linuxPath', label: 'Linux路径', description: 'Linux路径格式', example: '/home/user' }
    ],
    optionsTemplate: {
      description: '下拉选择、单选框、多选框等需要配置options数组',
      format: '[ { label: "显示文本", value: "值" }, ... ]',
      example: `options: [
  { label: "选项一", value: "1" },
  { label: "选项二", value: "2" },
  { label: "选项三", value: "3" }
]`
    },
    slots: [
      {
        name: '[fieldName]',
        description: '自定义表单项插槽，fieldName 为字段的 prop 值',
        params: '{ formData, mode, config }',
        example: '<template #name="{ formData, mode }">\n  <el-input v-model="formData.name" />\n</template>'
      }
    ]
  },
  {
    name: 'SimpleDetail',
    icon: '👁️',
    description: '简单详情组件，以抽屉形式展示数据详情，支持字典标签和多标签展示。',
    props: [
      {
        name: 'title',
        type: 'String',
        required: false,
        default: '详情',
        description: '详情弹窗标题',
        example: 'title="用户详情"'
      },
      {
        name: ':options',
        type: 'Array',
        required: true,
        description: '详情字段配置数组，通常使用表头配置（headers）',
        example: ':options="tableConfig.headers"'
      }
    ],
    methods: [
      {
        name: 'show',
        params: 'row',
        description: '显示详情，参数为行数据对象',
        example: 'detailRef.value.show(row)'
      },
      {
        name: 'close',
        params: '',
        description: '关闭详情弹窗',
        example: 'detailRef.value.close()'
      }
    ],
    slots: [
      {
        name: '[prop]',
        description: '自定义字段显示插槽',
        params: '{ row, data }',
        example: '<template #status="{ row }">\n  <el-tag>{{ row }}</el-tag>\n</template>'
      }
    ]
  },
  {
    name: 'SearchForm',
    icon: '🔍',
    description: '搜索表单组件，支持多种搜索字段类型，支持字段折叠。',
    props: [
      {
        name: ':fields',
        type: 'Array',
        required: true,
        description: '搜索字段配置数组',
        example: ':fields="searchFields"'
      },
      {
        name: ':search-form',
        type: 'Object',
        required: true,
        description: '搜索表单数据对象',
        example: ':search-form="searchForm"'
      },
      {
        name: ':on-search',
        type: 'Function',
        required: true,
        description: '搜索按钮点击回调',
        example: ':on-search="handleSearch"'
      },
      {
        name: ':on-reset',
        type: 'Function',
        required: true,
        description: '重置按钮点击回调',
        example: ':on-reset="handleReset"'
      }
    ]
  },
  {
    name: 'MultiTooltips',
    icon: '🏷️',
    description: '多标签提示组件，优雅展示多个标签，超过2个自动折叠。',
    props: [
      {
        name: ':data',
        type: 'Array',
        required: true,
        description: '标签数据数组',
        example: ':data="[\'标签1\', \'标签2\', \'标签3\']"'
      }
    ]
  }
]
