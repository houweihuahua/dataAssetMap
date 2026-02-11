# 数据分布视图组件

## 概述

数据分布视图是一个企业级数据治理门户的核心组件，用于展示数据在各系统间的分布情况和血缘关系。

## 技术栈

- React 17
- Ant Design 3.x
- ReactFlow 11.x
- Axios

## 功能特性

### 1. 四种视角查看数据分布

- **安全视角**：从数据安全等级查看（核心数据、重要数据、敏感数据、其它一般数据）
- **业务视角**：从业务分类查看（客户数据、保单数据、理赔数据、渠道数据、财务数据）
- **属主视角**：从数据拥有部门查看
- **数据目录视角**：从数据目录分类查看

### 2. 全局搜索

支持四种搜索类型：
- 搜表
- 搜字段
- 搜指标（业务经营指标、监管报告指标）
- 搜标签

### 3. 数据血缘图

- 使用 ReactFlow 展示数据流转关系
- 自动缩放适配容器
- 支持拖拽、缩放、导航

### 4. 导出导入

支持导出导入：
- 数据安全分级
- 数据资产目录
- 指标数据资产
- 标签数据资产

## 数据源配置

### Mock模式（默认）

```javascript
// /src/config/dataSourceConfig.js
export const DATA_SOURCE_MODE = 'mock';
```

使用本地模拟数据，适用于开发和演示。

### API模式

```javascript
// /src/config/dataSourceConfig.js
export const DATA_SOURCE_MODE = 'api';
```

使用真实API接口，需要配置后端服务。

## API接口定义

所有接口定义在 `/src/api/dataDistributionApi.js`，包括：

### 数据分布接口

```javascript
// 获取安全视角数据
GET /api/data-distribution/security

// 获取业务视角数据
GET /api/data-distribution/business

// 获取属主视角数据
GET /api/data-distribution/owner

// 获取数据目录视角数据
GET /api/data-distribution/catalog
```

### 详情接口

```javascript
// 获取详细数据
GET /api/data-distribution/detail?view={view}&category={category}
```

参数：
- `view`: 视角类型（security/business/owner/catalog）
- `category`: 分类名称

### 搜索接口

```javascript
// 全局搜索
POST /api/data-distribution/search
{
  "keyword": "customer",
  "searchTypes": ["table", "field", "metric", "tag"]
}
```

### 血缘图接口

```javascript
// 获取数据血缘图
GET /api/data-distribution/lineage?table={table}&field={field}
```

参数：
- `table`: 表名（必填）
- `field`: 字段名（可选）

### 标签接口

```javascript
// 获取标签详情
GET /api/data-distribution/tags?category={category}
```

### 导出导入接口

```javascript
// 导出数据
POST /api/data-distribution/export
{
  "exportTypes": ["security", "catalog", "metrics", "tags"]
}

// 导入数据
POST /api/data-distribution/import
Content-Type: multipart/form-data
```

## 使用示例

```jsx
import React from 'react';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

function App() {
  return (
    <div className="App">
      <DataDistributionView />
    </div>
  );
}

export default App;
```

## 目录结构

```
/src
  /api
    dataDistributionApi.js          # API接口定义
  /components
    /DataDistribution
      DataDistributionView.jsx      # 主组件
      DataDistributionView.less     # 样式文件
      README.md                      # 组件文档
  /config
    dataSourceConfig.js             # 数据源配置
  /mockData
    dataDistributionMock.js         # 模拟数据
  /services
    dataDistributionService.js      # 服务层
```

## Mock数据结构

详见 `/src/mockData/dataDistributionMock.js`，包括：

- `securityData`: 安全视角数据
- `businessData`: 业务视角数据
- `ownerData`: 属主视角数据
- `catalogData`: 数据目录视角数据
- `fieldDatabase`: 字段数据库
- `tagDatabase`: 标签数据库
- `securityDetailData`: 安全视角详情数据
- `businessDetailData`: 业务视角详情数据
- `lineageGraphData`: 血缘图数据

## ReactFlow 自动适配

组件实现了以下自动适配功能：

1. **初始加载时自动适配**：打开血缘图弹窗时自动缩放
2. **查询后自动适配**：每次查询新的血缘图后自动缩放
3. **切换页面后自动适配**：切换不同表或字段的血缘图时自动缩放

实现代码：

```javascript
// ReactFlow 初始化
onReactFlowInit = (instance) => {
  this.setState({ reactFlowInstance: instance });
  this.fitViewToContainer();
};

// 自动适配容器
fitViewToContainer = () => {
  if (this.state.reactFlowInstance) {
    this.state.reactFlowInstance.fitView({ 
      padding: 0.2,  // 20%的边距
      duration: 400  // 400ms动画
    });
  }
};

// 查看血缘时调用
handleViewLineage = async (table, field) => {
  // ... 加载数据 ...
  
  // 等待Modal渲染后再自动适配
  setTimeout(() => {
    this.fitViewToContainer();
  }, 100);
};
```

## 样式定制

主题色采用友邦红 `#B8123E`，可在以下位置修改：

1. 组件内联样式：`styles` 对象
2. Less文件：`DataDistributionView.less`
3. Ant Design主题覆盖

## 浏览器兼容性

- Chrome >= 60
- Firefox >= 60
- Safari >= 12
- Edge >= 79

## 注意事项

1. **数据源切换**：修改 `dataSourceConfig.js` 后需重启开发服务器
2. **API配置**：使用API模式时需配置正确的后端地址
3. **文件上传**：导入功能需要后端支持 multipart/form-data
4. **ReactFlow性能**：大型血缘图（节点数>100）建议启用虚拟化

## 开发调试

```bash
# 启动开发服务器
npm start

# 构建生产版本
npm run build
```

## License

Copyright © 2024 友邦保险
