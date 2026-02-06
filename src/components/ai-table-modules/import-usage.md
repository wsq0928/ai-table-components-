# Import 组件使用说明

## 简介

Import 组件是一个通用的文件上传组件，支持拖拽上传、文件大小验证、自定义上传接口等功能。

## 基本用法

```vue
<template>
  <ImportFile upload-api="/api/import" @success="handleSuccess" />
</template>

<script setup>
import ImportFile from "@/components/ai-table-modules/import.vue";
import { ElMessage } from "element-plus";

const handleSuccess = (data) => {
  console.log("上传成功:", data);
  ElMessage.success("导入成功");
  // 刷新列表等操作
};
</script>
```

## Props 属性

| 属性        | 类型    | 默认值            | 说明               |
| ----------- | ------- | ----------------- | ------------------ |
| uploadApi   | String  | 必填              | 上传接口地址       |
| showButton  | Boolean | true              | 是否显示按钮       |
| buttonText  | String  | '导入'            | 按钮文字           |
| buttonType  | String  | 'primary'         | 按钮类型           |
| dialogTitle | String  | '文件上传'        | 对话框标题         |
| dialogWidth | String  | '45%'             | 对话框宽度         |
| accept      | String  | '.csv,.xlsx,.xls' | 允许的文件类型     |
| maxSize     | Number  | 10                | 文件大小限制（MB） |
| multiple    | Boolean | false             | 是否允许多选       |
| limit       | Number  | 1                 | 最大上传数量       |
| tipText     | String  | -                 | 提示文字           |
| extraParams | Object  | {}                | 额外的请求参数     |

## Events 事件

| 事件名  | 参数  | 说明           |
| ------- | ----- | -------------- |
| success | data  | 上传成功时触发 |
| error   | error | 上传失败时触发 |
| cancel  | -     | 取消上传时触发 |

## 方法

| 方法名      | 参数 | 说明           |
| ----------- | ---- | -------------- |
| openDialog  | -    | 打开上传对话框 |
| closeDialog | -    | 关闭上传对话框 |

## 完整示例

```vue
<template>
  <div>
    <!-- 基础用法 -->
    <ImportFile upload-api="/api/import/users" @success="handleSuccess" />

    <!-- 自定义配置 -->
    <ImportFile
      upload-api="/api/import/products"
      button-text="批量导入"
      button-type="success"
      dialog-title="产品批量导入"
      accept=".xlsx,.xls"
      :max-size="20"
      tip-text="请上传 Excel 文件，大小不超过 20MB"
      :extra-params="{ category: 'electronics' }"
      @success="handleProductImport"
      @error="handleError"
    />

    <!-- 不显示按钮，通过 ref 调用 -->
    <ImportFile
      ref="importRef"
      :show-button="false"
      upload-api="/api/import/data"
      @success="handleSuccess"
    />
    <el-button @click="openImport">打开导入</el-button>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ImportFile from "@/components/ai-table-modules/import.vue";
import { ElMessage } from "element-plus";

const importRef = ref();

const handleSuccess = (data) => {
  console.log("导入成功:", data);
  ElMessage.success("导入成功");
  // 刷新列表
  loadData();
};

const handleProductImport = (data) => {
  console.log("产品导入成功:", data);
  ElMessage.success(`成功导入 ${data.count} 个产品`);
};

const handleError = (error) => {
  console.error("导入失败:", error);
  ElMessage.error("导入失败，请重试");
};

const openImport = () => {
  importRef.value?.openDialog();
};

const loadData = () => {
  // 重新加载数据
};
</script>
```

## 在 AiTableModules 中使用

```vue
<template>
  <AiTableModules :data="tableData" :headers="headers" :handle-add="handleAdd">
    <!-- 在工具栏左侧插槽中添加导入按钮 -->
    <template #toolbar-left>
      <ImportFile
        upload-api="/api/import/users"
        @success="handleImportSuccess"
      />
    </template>
  </AiTableModules>
</template>

<script setup>
import { ref } from "vue";
import AiTableModules from "@/components/ai-table-modules/index.vue";
import ImportFile from "@/components/ai-table-modules/import.vue";
import { ElMessage } from "element-plus";

const tableData = ref([]);

const handleImportSuccess = (data) => {
  ElMessage.success("导入成功");
  // 重新加载列表
  loadTableData();
};

const loadTableData = () => {
  // 加载表格数据
};
</script>
```

## 注意事项

1. **必须提供 uploadApi**：这是必填属性，指定文件上传的接口地址
2. **文件大小限制**：默认 10MB，可通过 maxSize 属性修改
3. **文件类型限制**：默认支持 .csv,.xlsx,.xls，可通过 accept 属性修改
4. **上传格式**：组件使用 FormData 格式上传，文件字段名为 'file'
5. **额外参数**：可通过 extraParams 传递额外的请求参数
6. **错误处理**：建议监听 error 事件进行错误处理

## 后端接口要求

后端接口应该：

- 接受 POST 请求
- 接收 multipart/form-data 格式的数据
- 文件字段名为 'file'
- 返回 JSON 格式的响应

示例响应：

```json
{
  "code": 200,
  "message": "导入成功",
  "data": {
    "count": 100,
    "success": 95,
    "failed": 5
  }
}
```
