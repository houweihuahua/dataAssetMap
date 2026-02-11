# 数据分布组件快速开始指南

## 📋 目录

1. [系统要求](#系统要求)
2. [文件结构](#文件结构)
3. [快速集成](#快速集成)
4. [配置说明](#配置说明)
5. [常见问题](#常见问题)

---

## 系统要求

### 环境依赖

- Node.js >= 12.x
- React 17.x
- Ant Design 3.26.x
- ReactFlow 11.x

### 已安装的依赖（来自您的 package.json）

✅ react@17.0.1  
✅ react-dom@17.0.1  
✅ antd@3.26.19  
✅ @ant-design/icons@4.8.0  
✅ reactflow@11.10.0  
✅ axios@0.21.0  
✅ react-router-dom@5.2.0

**无需额外安装依赖！**

---

## 文件结构

已创建的文件列表：

```
/src
├── /api
│   ├── dataDistributionApi.js          # API接口定义
│   └── API_SPECIFICATION.md            # API接口文档
├── /components
│   └── /DataDistribution
│       ├── DataDistributionView.jsx    # 主组件（Class Component）
│       ├── DataDistributionView.less   # 样式文件
│       ├── example.jsx                 # 集成示例
│       └── README.md                   # 组件文档
├── /config
│   └── dataSourceConfig.js             # 数据源配置
├── /mockData
│   └── dataDistributionMock.js         # 模拟数据
└── /services
    └── dataDistributionService.js      # 服务层（统一数据获取）
```

---

## 快速集成

### 步骤 1: 确认依赖

检查 `package.json` 确认以下依赖已安装：

```json
{
  "dependencies": {
    "react": "^17.0.1",
    "antd": "^3.26.19",
    "@ant-design/icons": "^4.8.0",
    "reactflow": "^11.10.0",
    "axios": "^0.21.0"
  }
}
```

### 步骤 2: 导入组件

在您的页面中导入组件：

```jsx
import React, { Component } from 'react';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

class DataAssetsPage extends Component {
  render() {
    return (
      <div>
        <DataDistributionView />
      </div>
    );
  }
}

export default DataAssetsPage;
```

### 步骤 3: 配置路由（如果使用 React Router）

在您的路由配置中添加：

```jsx
import { Route } from 'react-router-dom';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

// 在您的路由配置中
<Route path="/data-assets/distribution" component={DataDistributionView} />
```

### 步骤 4: 运行项目

```bash
npm start
# 或
npm run dev
```

访问 `http://localhost:3000/data-assets/distribution` (根据您的路由配置)

---

## 配置说明

### 1. 数据源配置

**位置**: `/src/config/dataSourceConfig.js`

#### Mock 模式（默认，推荐开发使用）

```javascript
export const DATA_SOURCE_MODE = 'mock';
```

- ✅ 无需后端
- ✅ 数据已准备好
- ✅ 立即可用

#### API 模式（生产环境）

```javascript
export const DATA_SOURCE_MODE = 'api';
```

配置后端地址：

```javascript
export const API_CONFIG = {
  baseURL: 'http://your-backend-api.com',
  timeout: 30000,
};
```

### 2. 样式配置

#### 主题色

默认使用友邦红 `#B8123E`，修改位置：

1. **组件内联样式**: `/src/components/DataDistribution/DataDistributionView.jsx` 中的 `styles` 对象
2. **Less 样式**: `/src/components/DataDistribution/DataDistributionView.less`

示例：

```jsx
// 在 DataDistributionView.jsx 的 styles 对象中
viewButtonActive: {
  backgroundColor: '#YOUR_COLOR', // 修改主题色
  borderColor: '#YOUR_COLOR',
},
```

### 3. ReactFlow 配置

#### 自动适配已配置

组件已实现以下自动适配功能：

- ✅ 打开血缘图时自动缩放
- ✅ 查询后自动缩放
- ✅ 切换页面后自动缩放

无需额外配置！

#### 自定义适配参数

如需调整，修改 `fitViewToContainer` 方法：

```jsx
fitViewToContainer = () => {
  if (this.state.reactFlowInstance) {
    this.state.reactFlowInstance.fitView({ 
      padding: 0.2,  // 调整边距（0-1之间）
      duration: 400  // 调整动画时长（ms）
    });
  }
};
```

---

## 常见问题

### Q1: 组件显示空白？

**A**: 检查以下几点：

1. 确认所有依赖已安装
2. 检查控制台是否有错误
3. 确认数据源配置正确（默认使用 mock 模式）

```bash
# 重新安装依赖
npm install
```

### Q2: 样式不生效？

**A**: 确保 Less 文件已被正确加载

1. 检查 webpack 配置中的 less-loader
2. 在组件文件中确认已导入样式：

```jsx
import './DataDistributionView.less';
```

### Q3: ReactFlow 不显示？

**A**: 检查以下几点：

1. 确认 `reactflow@11.10.0` 已安装
2. 确认样式文件已导入：

```jsx
import 'reactflow/dist/style.css';
```

3. 确认 Modal 容器高度设置：

```jsx
bodyStyle={{ height: '70vh', padding: 0 }}
```

### Q4: 如何切换到 API 模式？

**A**: 

1. 修改 `/src/config/dataSourceConfig.js`:

```javascript
export const DATA_SOURCE_MODE = 'api';

export const API_CONFIG = {
  baseURL: 'http://your-backend-api.com',
  timeout: 30000,
};
```

2. 确保后端接口已实现（参考 `/src/api/API_SPECIFICATION.md`）

3. 重启开发服务器

### Q5: 如何自定义 Mock 数据？

**A**: 修改 `/src/mockData/dataDistributionMock.js`

示例：

```javascript
// 添加新的安全等级
export const securityData = [
  // ... 现有数据
  {
    level: '公开数据',
    color: '#87D068',
    fieldCount: 500,
    percentage: 40,
    position: 'bottom',
    systems: ['公开系统'],
  },
];
```

### Q6: 如何集成到现有布局？

**A**: 参考 `/src/components/DataDistribution/example.jsx` 中的示例

推荐方式：

```jsx
import React, { Component } from 'react';
import { Layout } from 'antd';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

const { Content } = Layout;

class YourPage extends Component {
  render() {
    return (
      <Layout>
        {/* 您的 Header、Sider 等 */}
        <Content style={{ padding: '24px', background: '#f0f2f5' }}>
          <DataDistributionView />
        </Content>
      </Layout>
    );
  }
}
```

### Q7: 导出功能不工作？

**A**: 

**Mock 模式**: 自动生成 JSON 文件下载，无需后端

**API 模式**: 需要后端实现导出接口，参考 API 文档：

```javascript
// 后端需返回文件流
Content-Type: application/octet-stream
Content-Disposition: attachment; filename="export.json"
```

### Q8: 如何添加权限控制？

**A**: 参考 example.jsx 中的 `ProtectedDataDistribution` 示例

```jsx
class ProtectedDataDistribution extends Component {
  componentDidMount() {
    // 检查权限
    this.checkPermission();
  }

  checkPermission = async () => {
    // 调用您的权限检查接口
    const hasPermission = await yourPermissionCheck();
    this.setState({ hasPermission });
  };

  render() {
    if (!this.state.hasPermission) {
      return <div>无权限</div>;
    }
    return <DataDistributionView />;
  }
}
```

### Q9: 血缘图节点样式如何自定义？

**A**: 修改 `/src/components/DataDistribution/DataDistributionView.less`

```less
.react-flow__node {
  border-radius: 8px;
  padding: 12px 16px;
  border: 2px solid #B8123E; // 修改边框颜色
  background-color: #fff;     // 修改背景色
}

.react-flow__node-input {
  background-color: #e6f7ff;  // 输入节点颜色
  border-color: #1890ff;
}
```

### Q10: 如何添加新的视角？

**A**: 

1. 在 mockData 中添加数据：

```javascript
// /src/mockData/dataDistributionMock.js
export const customViewData = [
  {
    category: '自定义分类',
    // ... 其他字段
  },
];
```

2. 在组件中添加渲染方法：

```jsx
renderCustomCards = () => {
  // 类似 renderBusinessCards
};
```

3. 在视角按钮中添加选项：

```jsx
const views = [
  // ... 现有视角
  { key: 'custom', icon: 'star', label: '自定义视角' },
];
```

---

## 技术支持

### 文档

- 📖 组件文档: `/src/components/DataDistribution/README.md`
- 📖 API 文档: `/src/api/API_SPECIFICATION.md`
- 📖 集成示例: `/src/components/DataDistribution/example.jsx`

### 示例数据

所有 Mock 数据位于 `/src/mockData/dataDistributionMock.js`，包含：

- ✅ 安全视角数据
- ✅ 业务视角数据
- ✅ 属主视角数据
- ✅ 数据目录视角数据
- ✅ 字段数据库
- ✅ 标签数据库
- ✅ 血缘图数据
- ✅ 详情数据

### 调试模式

开启调试信息：

```javascript
// /src/config/dataSourceConfig.js
export const DEBUG_MODE = true;
```

---

## 下一步

1. ✅ 组件已就绪，使用 Mock 数据测试
2. 🔧 根据需求自定义样式和数据
3. 🌐 准备好后切换到 API 模式
4. 📊 实现后端接口（参考 API 文档）
5. 🚀 部署上线

---

## 版本信息

- **组件版本**: 1.0.0
- **React 版本**: 17.0.1
- **Ant Design 版本**: 3.26.19
- **ReactFlow 版本**: 11.10.0
- **创建日期**: 2024-01-01

---

**祝您使用愉快！** 🎉
