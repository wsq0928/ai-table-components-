<template>
  <div class="list-module">
    <AiTableModules
      :data="tableConfig.data"
      :headers="tableConfig.headers"
      :loading="tableConfig.loading"
      :pager="tableConfig.pager"
      :searchFields="tableConfig.searchFields"
      :searchFieldsNumber="2"
      :rowActions="tableConfig.rowActions"
      :handleSearch="tableConfig.handleSearch"
      :handleReset="tableConfig.handleReset"
      :handleAdd="tableConfig.handleAdd"
      :handleDelete="tableConfig.handleDelete"
      :handlePageChange="tableConfig.handlePageChange"
      :handleSizeChange="tableConfig.handleSizeChange"
      :handleRowAction="tableConfig.handleRowAction"
      :handleSelectionChange="tableConfig.handleSelectionChange"
      :handleSortChange="tableConfig.handleSortChange"
      :draggable="true"
      :handleRowDrag="tableConfig.handleRowDrag"
      :height="tableConfig.height"
      :expandable="true"
      :handleExpandChange="tableConfig.handleExpandChange"
      :importApi="tableConfig.importApi"
      :handleImport="tableConfig.handleImport"
      :rowActionsWidth="260"
      :rowActionsFixed="'right'"
    >
      <!-- 自定义工具栏左侧 -->
      <template #toolbar-left>
        <el-button
          type="success"
          :icon="Download"
          @click="handleExport"
        >导出数据</el-button>
        <el-button
          type="warning"
          :icon="Setting"
        >批量设置</el-button>
      </template>

      <!-- 自定义搜索右侧 -->
      <template #search-extra="{ searchForm }">
        <el-button
          type="info"
          @click="handleAdvancedFilter"
        >高级筛选</el-button>
      </template>

      <!-- 自定义名称列 -->
      <template #name="{ row }">
        <div style="display: flex; align-items: center; gap: 8px;">
          <el-avatar
            :size="32"
            :src="row.avatar"
          />
          <div>
            <div style="font-weight: 600; color: #303133;">{{ row.name }}</div>
            <div style="font-size: 12px; color: #909399;">ID: {{ row.id }}</div>
          </div>
        </div>
      </template>

      <!-- 自定义状态列 -->
      <template #status="{ row }">
        <el-tag
          :type="row.status === 1 ? 'success' : row.status === 2 ? 'warning' : 'info'"
          effect="dark"
        >
          {{ row.status === 1 ? '在线' : row.status === 2 ? '忙碌' : '离线' }}
        </el-tag>
      </template>

      <!-- 展开行内容 -->
      <template #expand="{ row }">
        <div class="expand-content">
          <el-descriptions
            :column="2"
            border
          >
            <el-descriptions-item
              label="详细地址">{{ row.address }}</el-descriptions-item>
            <el-descriptions-item
              label="注册时间">{{ row.registerTime }}</el-descriptions-item>
            <el-descriptions-item
              label="最后登录">{{ row.lastLoginTime }}</el-descriptions-item>
            <el-descriptions-item
              label="登录IP">{{ row.lastLoginIp }}</el-descriptions-item>
            <el-descriptions-item
              label="备注"
              :span="2"
            >{{ row.remark }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </template>
    </AiTableModules>

    <!-- 新增/编辑抽屉 -->
    <AddReuse
      :visible="addDrawer.visible"
      :mode="addDrawer.mode"
      :title="addDrawer.title"
      :form-config="addDrawer.formConfig"
      :form-data="addDrawer.formData"
      :on-confirm="handleAddConfirm"
      :on-cancel="handleAddCancel"
      @update:visible="addDrawer.visible = $event"
      size="700px"
    >
      <!-- 自定义头像插槽 -->
      <template #avatar="{ formData }">
        <el-form-item
          label="头像"
          prop="avatar"
        >
          <el-upload
            class="avatar-uploader"
            :show-file-list="false"
            :before-upload="beforeAvatarUpload"
          >
            <img
              v-if="formData.avatar"
              :src="formData.avatar"
              class="avatar"
            />
            <el-icon
              v-else
              class="avatar-uploader-icon"
            >
              <Plus />
            </el-icon>
          </el-upload>
        </el-form-item>
      </template>

      <!-- 自定义技能标签插槽 -->
      <template #skills="{ formData }">
        <el-form-item
          label="技能标签"
          prop="skills"
        >
          <div style="display: flex; flex-wrap: wrap; gap: 8px;">
            <el-tag
              v-for="skill in formData.skills"
              :key="skill"
              closable
              @close="handleRemoveSkill(skill)"
            >
              {{ skill }}
            </el-tag>
            <el-input
              v-if="showSkillInput"
              ref="skillInputRef"
              v-model="newSkill"
              size="small"
              style="width: 100px;"
              @keyup.enter="handleAddSkill"
              @blur="handleAddSkill"
            />
            <el-button
              v-else
              size="small"
              @click="showSkillInput = true"
            >+ 添加</el-button>
          </div>
        </el-form-item>
      </template>
    </AddReuse>

    <!-- 详情抽屉 -->
    <SimpleDetail
      ref="detailDrawerRef"
      title="用户详情"
      :options="detailOptions"
    >
      <!-- 自定义头像显示 -->
      <template #avatar="{ data }">
        <el-avatar
          :size="60"
          :src="data.avatar"
        />
      </template>

      <!-- 自定义状态显示 -->
      <template #status="{ data }">
        <el-tag
          :type="data.status === 1 ? 'success' : data.status === 2 ? 'warning' : 'info'"
          effect="dark"
          size="large"
        >
          {{ data.status === 1 ? '在线' : data.status === 2 ? '忙碌' : '离线' }}
        </el-tag>
      </template>

      <!-- footer插槽 -->
      <template #footer="{ data }">
        <div
          style="margin-top: 20px; padding-top: 20px; border-top: 1px solid #eee;"
        >
          <el-button
            type="primary"
            @click="handleEditFromDetail(data)"
          >编辑用户</el-button>
          <el-button
            type="danger"
            @click="handleDeleteFromDetail(data)"
          >删除用户</el-button>
        </div>
      </template>
    </SimpleDetail>
  </div>
</template>

<script setup>
import { reactive, ref, nextTick } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { Download, Setting, Filter, Plus } from "@element-plus/icons-vue";
import AiTableModules from "../../components/ai-table-modules/index.vue";
import AddReuse from "../../components/add/components/addReuse.vue";
import SimpleDetail from "../../components/ai-table-modules/simple-detail.vue";

// 详情抽屉引用
const detailDrawerRef = ref(null);

// 技能标签相关
const showSkillInput = ref(false);
const newSkill = ref("");
const skillInputRef = ref(null);

// 表格配置
const tableConfig = reactive({
  height: "100%",

  // 表格数据 - 5条完整示例数据
  data: [
    {
      id: 1001,
      name: "张小明",
      avatar: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png",
      email: "zhangxiaoming@example.com",
      phone: "13800138001",
      age: 28,
      gender: 1,
      status: 1,
      level: 3,
      department: "技术部",
      position: "高级工程师",
      salary: 25000,
      createTime: "2023-01-15",
      lastLoginTime: "2024-02-05 14:30:00",
      lastLoginIp: "192.168.1.101",
      registerTime: "2023-01-15 09:00:00",
      address: "北京市朝阳区建国路88号SOHO现代城",
      remark: "技术能力强，工作认真负责，团队核心成员",
      skills: ["Vue", "React", "Node.js", "Python", "Docker"],
      hobbies: ["编程", "阅读", "跑步"],
      certifications: ["PMP认证", "AWS认证", "软考高级"],
      projects: ["电商平台", "管理系统", "数据分析"],
      tags: ["核心员工", "技术骨干", "优秀员工"],
      isVip: true,
      score: 95,
    },
    {
      id: 1002,
      name: "李思思",
      avatar: "https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png",
      email: "lisisi@example.com",
      phone: "13900139002",
      age: 25,
      gender: 2,
      status: 2,
      level: 2,
      department: "产品部",
      position: "产品经理",
      salary: 20000,
      createTime: "2023-06-20",
      lastLoginTime: "2024-02-05 16:45:00",
      lastLoginIp: "192.168.1.102",
      registerTime: "2023-06-20 10:30:00",
      address: "上海市浦东新区陆家嘴环路1000号",
      remark: "产品思维清晰，沟通能力优秀，用户体验意识强",
      skills: ["Axure", "Figma", "Sketch", "SQL", "数据分析"],
      hobbies: ["设计", "摄影", "旅行", "电影"],
      certifications: ["产品经理认证", "用户体验设计师"],
      projects: ["APP改版", "新功能规划", "用户调研"],
      tags: ["潜力股", "创新思维", "用户至上"],
      isVip: true,
      score: 88,
    },
    {
      id: 1003,
      name: "王大力",
      avatar: "https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png",
      email: "wangdali@example.com",
      phone: "13700137003",
      age: 32,
      gender: 1,
      status: 1,
      level: 4,
      department: "技术部",
      position: "技术总监",
      salary: 35000,
      createTime: "2021-03-10",
      lastLoginTime: "2024-02-06 08:15:00",
      lastLoginIp: "192.168.1.103",
      registerTime: "2021-03-10 08:00:00",
      address: "深圳市南山区科技园南区深圳湾科技生态园",
      remark: "10年开发经验，架构设计能力出色，管理经验丰富",
      skills: ["Java", "Go", "微服务", "Kubernetes", "架构设计", "团队管理"],
      hobbies: ["技术研究", "篮球", "游泳", "登山", "读书"],
      certifications: ["系统架构师", "高级项目管理师", "TOGAF认证"],
      projects: ["微服务架构", "云平台建设", "技术中台", "大数据平台"],
      tags: ["技术专家", "管理者", "导师"],
      isVip: true,
      score: 98,
    },
    {
      id: 1004,
      name: "赵美丽",
      avatar: "https://cube.elemecdn.com/6/94/4d3ea53c4e4e34cbe83de9f8e363apng.png",
      email: "zhaomeili@example.com",
      phone: "13600136004",
      age: 26,
      gender: 2,
      status: 0,
      level: 2,
      department: "设计部",
      position: "UI设计师",
      salary: 18000,
      createTime: "2023-09-01",
      lastLoginTime: "2024-02-04 18:00:00",
      lastLoginIp: "192.168.1.104",
      registerTime: "2023-09-01 09:30:00",
      address: "杭州市西湖区文三路90号东部软件园",
      remark: "设计风格独特，色彩搭配出色，注重细节",
      skills: ["Photoshop", "Illustrator", "Figma", "UI设计", "动效设计"],
      hobbies: ["绘画", "音乐", "瑜伽"],
      certifications: ["Adobe认证设计师", "UI设计师认证"],
      projects: ["品牌升级", "APP界面设计", "网站重构"],
      tags: ["设计新星", "审美在线"],
      isVip: false,
      score: 82,
    },
    {
      id: 1005,
      name: "刘强东",
      avatar: "https://cube.elemecdn.com/c/5c/88a2e74e8c9b0b92e1eb72a0a0e3dpng.png",
      email: "liuqiangdong@example.com",
      phone: "13500135005",
      age: 30,
      gender: 1,
      status: 1,
      level: 3,
      department: "运营部",
      position: "运营总监",
      salary: 28000,
      createTime: "2022-05-15",
      lastLoginTime: "2024-02-06 09:20:00",
      lastLoginIp: "192.168.1.105",
      registerTime: "2022-05-15 10:00:00",
      address: "广州市天河区珠江新城花城大道",
      remark: "数据驱动运营，增长黑客，ROI意识强",
      skills: ["数据分析", "用户增长", "内容运营", "活动策划", "SEO/SEM"],
      hobbies: ["健身", "美食", "旅行", "摄影", "写作"],
      certifications: ["运营专家认证", "Google Analytics认证", "增长黑客认证"],
      projects: ["用户增长计划", "品牌营销", "活动运营", "社区建设"],
      tags: ["增长专家", "数据驱动", "运营高手"],
      isVip: true,
      score: 91,
    },
  ],

  // 表头配置 - 使用所有表头属性
  headers: [
    {
      prop: "name",
      label: "姓名",
      slotName: "name", // 自定义插槽
      width: 200,
      fixed: "left", // 固定列
    },
    {
      prop: "email",
      label: "邮箱",
      width: 200,
      tooltip: true, // 超长文本提示
    },
    {
      prop: "phone",
      label: "手机号",
      width: 140,
    },
    {
      prop: "age",
      label: "年龄",
      width: 80,
      align: "center",
      sortable: true, // 可排序
    },
    {
      prop: "gender",
      label: "性别",
      width: 80,
      align: "center",
      dict: [
        { label: "男", value: 1, type: "primary" },
        { label: "女", value: 2, type: "danger" },
      ], // 字典标签
    },
    {
      prop: "status",
      label: "状态",
      slotName: "status", // 自定义插槽
      width: 100,
      align: "center",
    },
    {
      prop: "level",
      label: "级别",
      width: 100,
      align: "center",
      dict: [
        { label: "初级", value: 1, type: "info" },
        { label: "中级", value: 2, type: "" },
        { label: "高级", value: 3, type: "warning" },
        { label: "专家", value: 4, type: "success" },
      ],
    },
    {
      prop: "department",
      label: "部门",
      width: 120,
    },
    {
      prop: "position",
      label: "职位",
      width: 140,
    },
    {
      prop: "salary",
      label: "薪资",
      width: 120,
      align: "right",
      formatter: (row) => {
        return `¥${row.salary.toLocaleString()}`;
      }, // 格式化函数
    },
    {
      prop: "skills",
      label: "技能标签",
      multiTooltips: true, // 多标签提示
      width: 180,
    },
    {
      prop: "hobbies",
      label: "兴趣爱好",
      multiTooltips: true,
      width: 180,
    },
    {
      prop: "isVip",
      label: "VIP",
      width: 80,
      align: "center",
      formatter: (row) => {
        return row.isVip ? "是" : "否";
      },
    },
    {
      prop: "score",
      label: "评分",
      width: 100,
      align: "center",
      sortable: true,
      formatter: (row) => {
        return `${row.score}分`;
      },
    },
    {
      prop: "createTime",
      label: "创建时间",
      width: 120,
      sortable: true,
    },
  ],

  // 加载状态
  loading: false,

  // 分页配置
  pager: {
    current: 1,
    pageSize: 10,
    total: 5,
    pageSizes: [5, 10, 20, 50, 100],
    layout: "total, sizes, prev, pager, next, jumper",
  },

  // 搜索字段配置 - 使用所有搜索字段类型
  searchFields: [
    {
      prop: "name",
      label: "姓名",
      type: "input",
      placeholder: "请输入姓名",
    },
    {
      prop: "email",
      label: "邮箱",
      type: "input",
      placeholder: "请输入邮箱",
    },
    {
      prop: "phone",
      label: "手机号",
      type: "input",
      placeholder: "请输入手机号",
    },
    {
      prop: "status",
      label: "状态",
      type: "select",
      placeholder: "请选择状态",
      options: [
        { label: "全部", value: null },
        { label: "在线", value: 1 },
        { label: "忙碌", value: 2 },
        { label: "离线", value: 0 },
      ],
    },
    {
      prop: "gender",
      label: "性别",
      type: "select",
      placeholder: "请选择性别",
      options: [
        { label: "全部", value: null },
        { label: "男", value: 1 },
        { label: "女", value: 2 },
      ],
    },
    {
      prop: "department",
      label: "部门",
      type: "select",
      placeholder: "请选择部门",
      options: [
        { label: "全部", value: null },
        { label: "技术部", value: "技术部" },
        { label: "产品部", value: "产品部" },
        { label: "设计部", value: "设计部" },
        { label: "运营部", value: "运营部" },
      ],
    },
    {
      prop: "createTime",
      label: "创建时间",
      type: "date-range",
      placeholder: ["开始日期", "结束日期"],
    },
    {
      prop: "registerDate",
      label: "注册日期",
      type: "date",
      placeholder: "请选择注册日期",
    },
    {
      prop: "ageRange",
      label: "年龄范围",
      type: "number",
      placeholder: "请输入年龄",
    },
    {
      prop: "tags",
      label: "标签",
      type: "tag-input",
      placeholder: "请输入标签，回车分隔",
    },
    {
      prop: "levels",
      label: "级别",
      type: "select-multiple",
      placeholder: "请选择级别",
      options: [
        { label: "初级", value: 1 },
        { label: "中级", value: 2 },
        { label: "高级", value: 3 },
        { label: "专家", value: 4 },
      ],
    },
    {
      prop: "isVip",
      label: "VIP用户",
      type: "select",
      placeholder: "请选择",
      options: [
        { label: "全部", value: null },
        { label: "是", value: true },
        { label: "否", value: false },
      ],
    },
  ],

  // 行操作配置 - 多个操作按钮
  rowActions: [
    { key: "view", label: "查看", type: "info" },
    { key: "edit", label: "编辑", type: "primary" },
    { key: "clone", label: "克隆", type: "success" },
    { key: "reset", label: "重置", type: "warning" },
    { key: "delete", label: "删除", type: "danger" },
  ],

  // 导入API地址
  importApi: "/api/users/import",

  // 搜索方法
  handleSearch: (params) => {
    console.log("搜索参数:", params);
    tableConfig.loading = true;

    // 模拟API请求
    setTimeout(() => {
      tableConfig.loading = false;
      ElMessage.success(`搜索成功！共找到 ${tableConfig.pager.total} 条数据`);
      // 这里可以调用API获取数据
      // 然后更新 tableConfig.data 和 tableConfig.pager.total
    }, 500);
  },

  // 重置方法
  handleReset: () => {
    console.log("重置搜索");
    ElMessage.info("已重置搜索条件");
    // 重新加载数据
  },

  // 新增方法
  handleAdd: () => {
    console.log("新增用户");
    addDrawer.mode = "add";
    addDrawer.title = "新增用户";
    // 重置表单数据
    Object.assign(addDrawer.formData, {
      name: "",
      email: "",
      phone: "",
      age: null,
      gender: 1,
      status: 1,
      level: 1,
      department: "",
      position: "",
      salary: null,
      avatar: "",
      address: "",
      remark: "",
      skills: [],
      hobbies: [],
      certifications: [],
      projects: [],
      isVip: false,
      registerDate: "",
      entryDate: "",
      contractType: "",
      education: "",
      emergencyContact: "",
      emergencyPhone: "",
      idCard: "",
    });
    addDrawer.visible = true;
  },

  // 批量删除方法
  handleDelete: (selectedRows) => {
    console.log("批量删除:", selectedRows);
    ElMessageBox.confirm(
      `确定要删除选中的 ${selectedRows.length} 条数据吗？`,
      "批量删除",
      {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }
    ).then(() => {
      tableConfig.loading = true;
      // 模拟API请求
      setTimeout(() => {
        // 从数据中删除选中的行
        selectedRows.forEach(row => {
          const index = tableConfig.data.findIndex(item => item.id === row.id);
          if (index > -1) {
            tableConfig.data.splice(index, 1);
          }
        });
        tableConfig.pager.total = tableConfig.data.length;
        tableConfig.loading = false;
        ElMessage.success(`成功删除 ${selectedRows.length} 条数据`);
      }, 500);
    }).catch(() => {
      ElMessage.info("已取消删除");
    });
  },

  // 导入成功回调
  handleImport: (data) => {
    console.log("导入成功:", data);
    ElMessage.success("导入成功！");
    // 重新加载数据
  },

  // 分页变化
  handlePageChange: (page) => {
    console.log("页码变化:", page);
    tableConfig.pager.current = page;
    tableConfig.loading = true;
    // 模拟加载数据
    setTimeout(() => {
      tableConfig.loading = false;
    }, 300);
  },

  // 每页条数变化
  handleSizeChange: (size) => {
    console.log("每页条数变化:", size);
    tableConfig.pager.pageSize = size;
    tableConfig.pager.current = 1;
    tableConfig.loading = true;
    // 模拟加载数据
    setTimeout(() => {
      tableConfig.loading = false;
    }, 300);
  },

  // 排序变化
  handleSortChange: ({ prop, order }) => {
    console.log("排序变化:", prop, order);
    tableConfig.loading = true;
    // 模拟排序
    setTimeout(() => {
      if (order === "ascending") {
        tableConfig.data.sort((a, b) => a[prop] - b[prop]);
      } else if (order === "descending") {
        tableConfig.data.sort((a, b) => b[prop] - a[prop]);
      }
      tableConfig.loading = false;
      ElMessage.success("排序成功");
    }, 300);
  },

  // 行操作
  handleRowAction: (actionKey, row) => {
    console.log("行操作:", actionKey, row);

    if (actionKey === "view") {
      // 打开详情抽屉
      detailDrawerRef.value?.show(row);
    } else if (actionKey === "edit") {
      // 打开编辑抽屉
      addDrawer.mode = "edit";
      addDrawer.title = "编辑用户";
      Object.assign(addDrawer.formData, { ...row });
      addDrawer.visible = true;
    } else if (actionKey === "clone") {
      ElMessage.success(`克隆用户：${row.name}`);
      // 克隆逻辑
      const clonedData = { ...row, id: Date.now(), name: row.name + " (副本)" };
      tableConfig.data.push(clonedData);
      tableConfig.pager.total++;
    } else if (actionKey === "reset") {
      ElMessageBox.confirm(`确定要重置用户 ${row.name} 的密码吗？`, "重置密码", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        ElMessage.success(`已重置 ${row.name} 的密码`);
      });
    } else if (actionKey === "delete") {
      ElMessageBox.confirm(`确定要删除用户 ${row.name} 吗？`, "删除确认", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        tableConfig.loading = true;
        setTimeout(() => {
          const index = tableConfig.data.findIndex(item => item.id === row.id);
          if (index > -1) {
            tableConfig.data.splice(index, 1);
            tableConfig.pager.total--;
          }
          tableConfig.loading = false;
          ElMessage.success("删除成功");
        }, 500);
      });
    }
  },

  // 选中行变化
  handleSelectionChange: (selection) => {
    console.log("选中行变化:", selection);
    if (selection.length > 0) {
      ElMessage.info(`已选中 ${selection.length} 条数据`);
    }
  },

  // 拖拽排序
  handleRowDrag: ({ row, oldIndex, newIndex, data }) => {
    console.log("拖拽排序:", { row, oldIndex, newIndex });
    // 更新表格数据
    tableConfig.data = data;
    ElMessage.success(`已将 ${row.name} 从位置 ${oldIndex + 1} 移动到位置 ${newIndex + 1}`);
    // 这里可以调用后端接口保存新顺序
  },

  // 展开行变化
  handleExpandChange: (row, expandedRows) => {
    console.log("展开行变化:", row, expandedRows);
    if (expandedRows.some(item => item.id === row.id)) {
      ElMessage.info(`展开了 ${row.name} 的详细信息`);
    }
  },
});

// AddReuse 抽屉配置
const addDrawer = reactive({
  visible: false,
  mode: "add", // 'add' | 'edit'
  title: "新增用户",
  formData: {
    name: "",
    email: "",
    phone: "",
    age: null,
    gender: 1,
    status: 1,
    level: 1,
    department: "",
    position: "",
    salary: null,
    avatar: "",
    address: "",
    remark: "",
    skills: [],
    hobbies: [],
    certifications: [],
    projects: [],
    isVip: false,
    registerDate: "",
    entryDate: "",
    contractType: "",
    education: "",
    emergencyContact: "",
    emergencyPhone: "",
    idCard: "",
  },
  formConfig: [
    {
      prop: "avatar",
      label: "头像",
      slot: true, // 自定义插槽
    },
    {
      prop: "name",
      label: "姓名",
      type: "input",
      required: true,
      placeholder: "请输入姓名",
      maxlength: 50,
      showWordLimit: true,
    },
    {
      prop: "email",
      label: "邮箱",
      type: "input",
      required: true,
      placeholder: "请输入邮箱",
      rules: "email", // 使用内置规则
    },
    {
      prop: "phone",
      label: "手机号",
      type: "input",
      required: true,
      placeholder: "请输入手机号",
      rules: "phone", // 使用内置规则
    },
    {
      prop: "age",
      label: "年龄",
      type: "input-number",
      required: true,
      placeholder: "请输入年龄",
      min: 18,
      max: 65,
    },
    {
      prop: "gender",
      label: "性别",
      type: "radio",
      required: true,
      options: [
        { label: "男", value: 1 },
        { label: "女", value: 2 },
      ],
    },
    {
      prop: "status",
      label: "状态",
      type: "select",
      required: true,
      placeholder: "请选择状态",
      options: [
        { label: "在线", value: 1 },
        { label: "忙碌", value: 2 },
        { label: "离线", value: 0 },
      ],
    },
    {
      prop: "level",
      label: "级别",
      type: "select",
      required: true,
      placeholder: "请选择级别",
      options: [
        { label: "初级", value: 1 },
        { label: "中级", value: 2 },
        { label: "高级", value: 3 },
        { label: "专家", value: 4 },
      ],
    },
    {
      prop: "department",
      label: "部门",
      type: "select",
      required: true,
      placeholder: "请选择部门",
      filterable: true,
      options: [
        { label: "技术部", value: "技术部" },
        { label: "产品部", value: "产品部" },
        { label: "设计部", value: "设计部" },
        { label: "运营部", value: "运营部" },
        { label: "市场部", value: "市场部" },
        { label: "人事部", value: "人事部" },
      ],
    },
    {
      prop: "position",
      label: "职位",
      type: "input",
      required: true,
      placeholder: "请输入职位",
    },
    {
      prop: "salary",
      label: "薪资",
      type: "composite-input",
      required: true,
      placeholder: "请输入薪资",
      appendText: "元/月",
      tooltip: "税前月薪",
    },
    {
      prop: "education",
      label: "学历",
      type: "select",
      placeholder: "请选择学历",
      options: [
        { label: "高中", value: "高中" },
        { label: "大专", value: "大专" },
        { label: "本科", value: "本科" },
        { label: "硕士", value: "硕士" },
        { label: "博士", value: "博士" },
      ],
    },
    {
      prop: "hobbies",
      label: "兴趣爱好",
      type: "checkbox",
      options: [
        { label: "阅读", value: "阅读" },
        { label: "运动", value: "运动" },
        { label: "音乐", value: "音乐" },
        { label: "旅行", value: "旅行" },
        { label: "摄影", value: "摄影" },
        { label: "游戏", value: "游戏" },
      ],
    },
    {
      prop: "skills",
      label: "技能标签",
      slot: true, // 自定义插槽
    },
    {
      prop: "certifications",
      label: "认证证书",
      type: "select-multiple",
      placeholder: "请选择认证证书",
      collapseTags: true,
      collapseTagsTooltip: true,
      filterable: true,
      options: [
        { label: "PMP认证", value: "PMP认证" },
        { label: "AWS认证", value: "AWS认证" },
        { label: "软考高级", value: "软考高级" },
        { label: "系统架构师", value: "系统架构师" },
        { label: "Adobe认证", value: "Adobe认证" },
        { label: "Google Analytics认证", value: "Google Analytics认证" },
      ],
    },
    {
      prop: "registerDate",
      label: "注册日期",
      type: "date-picker",
      dateType: "date",
      placeholder: "请选择注册日期",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD",
    },
    {
      prop: "entryDate",
      label: "入职日期",
      type: "date-picker",
      dateType: "date",
      placeholder: "请选择入职日期",
      format: "YYYY-MM-DD",
      valueFormat: "YYYY-MM-DD",
    },
    {
      prop: "contractType",
      label: "合同类型",
      type: "select",
      placeholder: "请选择合同类型",
      options: [
        { label: "劳动合同", value: "劳动合同" },
        { label: "劳务合同", value: "劳务合同" },
        { label: "实习协议", value: "实习协议" },
        { label: "外包合同", value: "外包合同" },
      ],
    },
    {
      prop: "idCard",
      label: "身份证号",
      type: "input",
      placeholder: "请输入身份证号",
      maxlength: 18,
    },
    {
      prop: "emergencyContact",
      label: "紧急联系人",
      type: "input",
      placeholder: "请输入紧急联系人",
    },
    {
      prop: "emergencyPhone",
      label: "紧急联系电话",
      type: "input",
      placeholder: "请输入紧急联系电话",
    },
    {
      prop: "address",
      label: "详细地址",
      type: "textarea",
      placeholder: "请输入详细地址",
      rows: 3,
      maxlength: 200,
      showWordLimit: true,
    },
    {
      prop: "isVip",
      label: "VIP用户",
      type: "switch",
      activeText: "是",
      inactiveText: "否",
      activeValue: true,
      inactiveValue: false,
    },
    {
      prop: "remark",
      label: "备注",
      type: "textarea",
      placeholder: "请输入备注信息",
      rows: 4,
      maxlength: 500,
      showWordLimit: true,
    },
  ],
});

// SimpleDetail 详情配置
const detailOptions = [
  { prop: "avatar", label: "头像" },
  { prop: "name", label: "姓名" },
  { prop: "email", label: "邮箱" },
  { prop: "phone", label: "手机号" },
  { prop: "age", label: "年龄" },
  {
    prop: "gender",
    label: "性别",
    dict: [
      { label: "男", value: 1, type: "primary" },
      { label: "女", value: 2, type: "danger" },
    ],
  },
  { prop: "status", label: "状态" },
  {
    prop: "level",
    label: "级别",
    dict: [
      { label: "初级", value: 1, type: "info" },
      { label: "中级", value: 2, type: "" },
      { label: "高级", value: 3, type: "warning" },
      { label: "专家", value: 4, type: "success" },
    ],
  },
  { prop: "department", label: "部门" },
  { prop: "position", label: "职位" },
  { prop: "salary", label: "薪资" },
  { prop: "skills", label: "技能标签", multiTooltips: true },
  { prop: "hobbies", label: "兴趣爱好", multiTooltips: true },
  { prop: "certifications", label: "认证证书", multiTooltips: true },
  { prop: "projects", label: "参与项目", multiTooltips: true },
  { prop: "tags", label: "标签", multiTooltips: true },
  { prop: "createTime", label: "创建时间" },
  { prop: "lastLoginTime", label: "最后登录时间" },
  { prop: "lastLoginIp", label: "最后登录IP" },
  { prop: "address", label: "详细地址" },
  { prop: "remark", label: "备注" },
];

// 辅助方法
// 导出数据
const handleExport = () => {
  ElMessage.success("导出功能已触发");
  console.log("导出数据:", tableConfig.data);
  // 实际项目中这里可以调用导出API
};

// 高级筛选
const handleAdvancedFilter = () => {
  ElMessage.info("高级筛选功能已触发");
  // 打开高级筛选弹窗
};

// AddReuse 确认回调
const handleAddConfirm = async (formData) => {
  console.log("表单提交:", formData);

  // 模拟API请求
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (addDrawer.mode === "add") {
        // 新增
        const newData = {
          ...formData,
          id: Date.now(),
          avatar: formData.avatar || "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png",
          createTime: new Date().toISOString().split('T')[0],
          lastLoginTime: new Date().toLocaleString(),
          lastLoginIp: "192.168.1.100",
          registerTime: new Date().toLocaleString(),
          score: 80,
          tags: ["新员工"],
          projects: [],
        };
        tableConfig.data.unshift(newData);
        tableConfig.pager.total++;
      } else {
        // 编辑
        const index = tableConfig.data.findIndex(item => item.id === formData.id);
        if (index > -1) {
          tableConfig.data[index] = { ...tableConfig.data[index], ...formData };
        }
      }
      resolve();
    }, 1000);
  });
};

// AddReuse 取消回调
const handleAddCancel = () => {
  console.log("取消操作");
};

// 头像上传前验证
const beforeAvatarUpload = (file) => {
  const isImage = file.type.startsWith('image/');
  const isLt2M = file.size / 1024 / 1024 < 2;

  if (!isImage) {
    ElMessage.error('只能上传图片文件!');
    return false;
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过 2MB!');
    return false;
  }

  // 模拟上传成功
  const reader = new FileReader();
  reader.onload = (e) => {
    addDrawer.formData.avatar = e.target.result;
  };
  reader.readAsDataURL(file);

  return false; // 阻止自动上传
};

// 技能标签相关方法
const handleRemoveSkill = (skill) => {
  const index = addDrawer.formData.skills.indexOf(skill);
  if (index > -1) {
    addDrawer.formData.skills.splice(index, 1);
  }
};

const handleAddSkill = () => {
  if (newSkill.value && newSkill.value.trim()) {
    if (!addDrawer.formData.skills.includes(newSkill.value.trim())) {
      addDrawer.formData.skills.push(newSkill.value.trim());
    }
    newSkill.value = "";
  }
  showSkillInput.value = false;
};

// 从详情页编辑
const handleEditFromDetail = (data) => {
  detailDrawerRef.value?.close();
  addDrawer.mode = "edit";
  addDrawer.title = "编辑用户";
  Object.assign(addDrawer.formData, { ...data });
  addDrawer.visible = true;
};

// 从详情页删除
const handleDeleteFromDetail = (data) => {
  detailDrawerRef.value?.close();
  ElMessageBox.confirm(`确定要删除用户 ${data.name} 吗？`, "删除确认", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  }).then(() => {
    const index = tableConfig.data.findIndex(item => item.id === data.id);
    if (index > -1) {
      tableConfig.data.splice(index, 1);
      tableConfig.pager.total--;
      ElMessage.success("删除成功");
    }
  });
};
</script>
<style scoped>
.list-module {
  padding: 0;
  background-color: #f5f5f5;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.expand-content {
  padding: 20px;
  background-color: #f9fafc;
}

.expand-content :deep(.el-descriptions) {
  background-color: #fff;
}

/* 头像上传器样式 */
.avatar-uploader :deep(.el-upload) {
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s;
}

.avatar-uploader :deep(.el-upload:hover) {
  border-color: #409eff;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  line-height: 100px;
  text-align: center;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
}

.avatar {
  width: 100px;
  height: 100px;
  display: block;
  object-fit: cover;
  border-radius: 6px;
}
</style>
