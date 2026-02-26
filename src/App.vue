<template>
  <div id="app">
    <Layout />
  </div>
</template>

<script>
import Layout from './components/Layout.vue'

export default {
  name: 'App',
  components: {
    Layout
  }
}
// 对对对对
</script>

<style>
#app {
  font-family: "Helvetica Neue", Helvetica, "PingFang SC", "Hiragino Sans GB",
    "Microsoft YaHei", "微软雅黑", Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  min-height: 100vh;
  background-color: #f5f5f5;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 全局修复 Element Plus 输入框和按钮文字垂直居中问题 */
.el-input__wrapper {
  padding: 1px 11px !important;
}

.el-input__inner {
  height: 30px !important;
  line-height: 30px !important;
}

.el-input__inner::placeholder {
  line-height: 30px !important;
}

/* 修复选择框 */
.el-select .el-input__inner {
  height: 30px !important;
  line-height: 30px !important;
}

.el-select__wrapper {
  padding: 1px 11px !important;
}

.el-select .el-input__wrapper {
  padding: 1px 11px !important;
}

/* 修复按钮文字居中 */
.el-button {
  height: 32px;
  padding: 8px 15px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.el-button span {
  line-height: 1;
}

/* 修复日期选择器 */
.el-date-editor .el-input__inner {
  height: 30px !important;
  line-height: 30px !important;
}

.el-date-editor .el-input__wrapper {
  padding: 1px 11px !important;
}

/* 修复数字输入框 */
.el-input-number .el-input__inner {
  height: 30px !important;
  line-height: 30px !important;
  text-align: left !important;
}

/* 修复表单项中的输入框 */
.el-form-item__content .el-input__wrapper {
  padding: 1px 11px !important;
}

.el-form-item__content .el-input__inner {
  height: 30px !important;
  line-height: 30px !important;
}

/* 修复下拉选项 */
.el-select-dropdown__item {
  height: 34px;
  line-height: 34px;
  padding: 0 20px;
}

/* 修复 placeholder 在各种状态下的显示 */
.el-input__wrapper input::placeholder,
.el-textarea__inner::placeholder {
  color: #a8abb2;
  line-height: 30px !important;
}

/* 修复文本域 */
.el-textarea__inner {
  line-height: 1.5 !important;
  padding: 5px 11px;
}

/* 修复分页组件 */
.el-pagination {
  display: flex;
  align-items: center;
}

.el-pagination .el-pager li,
.el-pagination .btn-prev,
.el-pagination .btn-next {
  height: 28px;
  line-height: 28px;
  min-width: 28px;
}

.el-pagination .el-input__inner {
  height: 28px !important;
  line-height: 28px !important;
}

/* 修复标签输入框 */
.el-tag {
  height: 24px;
  line-height: 22px;
  display: inline-flex;
  align-items: center;
}
</style>
