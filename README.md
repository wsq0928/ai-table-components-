# 检查任务管理系统

基于 Vue 3 + Element Plus 的检查任务管理系统前端应用。

## 功能特性

### 检查任务列表
- ✅ 任务名称、检查模板、任务类型、任务状态、创建时间、创建人等字段展示
- ✅ 支持多条件组合查询（任务名称、任务类型、任务状态、创建时间范围）
- ✅ 任务类型：即时检查、定时检查、周期检查
- ✅ 任务状态：正在检查、检查完成
- ✅ 数据表格分页显示
- ✅ 表格操作：查看详情、编辑、删除
- ✅ PC端响应式适配

### 检查模板管理
- ✅ 模板名称、创建时间、创建人等字段展示
- ✅ 支持多条件查询（模板名称、创建时间范围、创建人）
- ✅ 新增模板功能（模板名称、模板描述）
- ✅ 编辑模板功能
- ✅ 删除模板功能
- ✅ 表单验证和数据校验
- ✅ 弹窗式编辑界面

### 界面特性
- 🎨 现代化 UI 设计
- 📱 响应式布局，适配不同屏幕尺寸
- 🔄 加载状态和交互反馈
- 📊 数据表格排序和筛选
- 🎯 用户友好的操作体验
- 🧭 左侧导航菜单，支持多页面切换
- 👤 顶部用户信息和系统标题

## 技术栈

- **Vue 3** - 渐进式 JavaScript 框架
- **Element Plus** - Vue 3 组件库
- **Vite** - 前端构建工具

## 快速开始

### 安装依赖
```bash
npm install
```

### 开发环境运行
```bash
npm run dev
```
访问 http://localhost:3000

### 构建生产版本
```bash
npm run build
```

### 预览生产构建
```bash
npm run preview
```

## 项目结构

```
cursor-check-tool/
├── public/                 # 静态资源
├── src/
│   ├── components/         # Vue 组件
│   │   ├── Layout.vue         # 主布局组件
│   │   ├── CheckTaskList.vue  # 检查任务列表组件
│   │   └── CheckTemplateList.vue # 检查模板列表组件
│   ├── App.vue            # 根组件
│   └── main.js            # 应用入口
├── index.html             # HTML 模板
├── vite.config.js         # Vite 配置
└── package.json           # 项目配置
```

## 主要组件

### Layout.vue
主布局组件，包含：
- 顶部导航栏（系统标题、用户信息）
- 左侧菜单导航
- 内容区域路由切换

### CheckTaskList.vue
检查任务列表主组件，包含：
- 搜索条件表单
- 数据表格展示
- 分页组件
- 操作按钮

### CheckTemplateList.vue
检查模板列表主组件，包含：
- 搜索条件表单
- 数据表格展示
- 新增/编辑模板对话框
- 表单验证功能

## 数据模型

### 检查任务字段
- `taskName`: 任务名称
- `checkTemplate`: 检查模板
- `taskType`: 任务类型（immediate/scheduled/periodic）
- `taskStatus`: 任务状态（checking/completed）
- `createTime`: 创建时间
- `creator`: 创建人

### 检查模板字段
- `templateName`: 模板名称
- `description`: 模板描述
- `createTime`: 创建时间
- `creator`: 创建人

## 浏览器兼容性

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

## 开发说明

### 自定义主题
可以通过修改 Element Plus 的 CSS 变量来自定义主题样式。

### 添加新功能
1. 在 `src/components/` 目录下创建新组件
2. 在对应页面中引入和使用
3. 更新路由配置（如需要）

### API 集成
当前使用模拟数据，实际使用时请：
1. 创建 API 服务文件
2. 替换组件中的模拟数据调用
3. 添加错误处理和加载状态

## 待开发功能

- [ ] 新增/编辑任务功能
- [ ] 任务详情页面
- [ ] 批量操作功能
- [ ] 数据导出功能
- [ ] 实时状态更新
- [ ] 权限管理

## 许可证

MIT License
