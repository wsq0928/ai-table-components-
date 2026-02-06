<template>
  <div class="layout-container">
    <!-- 顶部导航栏 -->
    <el-header class="layout-header">
      <div class="header-content">
        <div class="logo">
          <h2>王胜强列表封装项目</h2>
        </div>
        <div class="user-info">
          <el-dropdown>
            <span class="el-dropdown-link">
              <el-avatar
                :size="32"
                :src="userAvatar"
              />
              <span class="username">管理员</span>
              <el-icon class="el-icon--right">
                <ArrowDown />
              </el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人设置</el-dropdown-item>
                <el-dropdown-item divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </el-header>

    <!-- 主体内容区域 -->
    <el-container class="layout-main">
      <!-- 左侧菜单 -->
      <el-aside
        class="layout-aside"
        width="240px"
      >
        <el-menu
          :default-active="activeMenu"
          class="layout-menu"
          @select="handleMenuSelect"
          :unique-opened="true"
        >
          <el-menu-item index="list">
            <el-icon>
              <List />
            </el-icon>
            <span>列表开发</span>
          </el-menu-item>

          <el-menu-item index="form">
            <el-icon>
              <Document />
            </el-icon>
            <span>列表导出</span>
          </el-menu-item>
          <el-menu-item index="ces">
            <el-icon>
              <Document />
            </el-icon>
            <span>测试表单导出</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 右侧内容区域 -->
      <el-main class="layout-content">
        <div class="content-wrapper">
          <ListModule v-if="activeMenu === 'list'" />
          <FormModule v-if="activeMenu === 'form'" />
          <cesModule v-if="activeMenu === 'ces'" />
        </div>
      </el-main>
    </el-container>
  </div>
</template>

<script>
import { ref } from "vue";
import { ArrowDown, List, Document, Plus } from "@element-plus/icons-vue";
import ListModule from "../modules/list/index.vue";
import FormModule from "../modules/form/index.vue";
import cesModule from "../modules/ces/index.vue";


export default {
  name: "Layout",
  components: {
    ArrowDown,
    List,
    Document,
    Plus,
    ListModule,
    FormModule,
    cesModule,
  },
  setup () {
    const activeMenu = ref("list");
    const userAvatar = ref(
      "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png"
    );

    const handleMenuSelect = (index) => {
      activeMenu.value = index;
    };

    return {
      activeMenu,
      userAvatar,
      handleMenuSelect,
    };
  },
};
</script>

<style scoped>
.layout-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.layout-header {
  background-color: #fff;
  border-bottom: 1px solid #e4e7ed;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 0;
  height: 60px !important;
  z-index: 1000;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  padding: 0 20px;
}

.logo h2 {
  color: #409eff;
  margin: 0;
  font-size: 20px;
  font-weight: 600;
}

.user-info {
  display: flex;
  align-items: center;
}

.el-dropdown-link {
  display: flex;
  align-items: center;
  cursor: pointer;
  color: #606266;
  transition: color 0.3s;
}

.el-dropdown-link:hover {
  color: #409eff;
}

.username {
  margin: 0 8px;
  font-size: 14px;
}

.layout-main {
  flex: 1;
  height: calc(100vh - 60px);
}

.layout-aside {
  background-color: #fff;
  border-right: 1px solid #e4e7ed;
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.05);
}

.layout-menu {
  border-right: none;
  height: 100%;
}

.layout-menu .el-menu-item {
  height: 50px;
  line-height: 50px;
  font-size: 14px;
  color: #606266;
  border-radius: 0;
  margin: 0;
}

.layout-menu .el-menu-item:hover {
  background-color: #ecf5ff;
  color: #409eff;
}

.layout-menu .el-menu-item.is-active {
  background-color: #409eff;
  color: #fff;
}

.layout-menu .el-menu-item.is-active .el-icon {
  color: #fff;
}

.layout-content {
  background-color: #f5f5f5;
  padding: 0;
  overflow: hidden;
}

.content-wrapper {
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .layout-aside {
    width: 200px !important;
  }

  .header-content {
    padding: 0 15px;
  }

  .logo h2 {
    font-size: 18px;
  }
}

@media (max-width: 480px) {
  .layout-aside {
    width: 60px !important;
  }

  .layout-menu .el-menu-item span {
    display: none;
  }

  .username {
    display: none;
  }
}
</style>
