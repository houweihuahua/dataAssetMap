# 数据分布组件 - 完整文档

## 🎯 项目概述

这是一个为**友邦保险数据治理门户**开发的企业级数据分布可视化组件，用于展示数据在各系统间的分布情况和血缘关系。

### 核心特性

✅ **兼容现有系统** - React 17 + Ant Design 3.x  
✅ **纯 JSX 实现** - Class Component，无 TypeScript  
✅ **无 Tailwind 依赖** - 使用 Ant Design 组件和内联样式  
✅ **Mock/API 双模式** - 一键切换数据源  
✅ **ReactFlow 自动适配** - 血缘图自动缩放适配容器  
✅ **完整功能** - 四种视角、全局搜索、血缘图、导出导入  

---

## 📚 文档导航

### 🚀 快速开始

如果您是第一次使用，建议按以下顺序阅读：

1. **[快速开始指南](./QUICK_START.md)** ⭐ 推荐首先阅读
   - 系统要求
   - 快速集成步骤
   - 常见问题解答
   - 故障排除

2. **[集成检查清单](./INTEGRATION_CHECKLIST.md)**
   - 详细的检查项目
   - 从环境到上线的完整检查
   - 适合确保集成正确性

3. **[实现总结](./IMPLEMENTATION_SUMMARY.md)**
   - 详细的技术实现说明
   - 架构设计和改动说明
   - 配置指南

### 📖 详细文档

4. **[组件文档](./src/components/DataDistribution/README.md)**
   - 组件功能详解
   - ReactFlow 自动适配说明
   - Mock 数据结构

5. **[API 接口文档](./src/api/API_SPECIFICATION.md)**
   - 完整的 API 接口定义
   - 请求/响应示例
   - 接口测试示例

6. **[集成示例](./src/components/DataDistribution/example.jsx)**
   - 7 个实用的集成示例
   - 涵盖各种使用场景
   - 包含权限控制、响应式布局等

---

## 🗂️ 文件结构

```
项目根目录/
│
├── /src
│   ├── /api
│   │   ├── dataDistributionApi.js          # API接口定义
│   │   └── API_SPECIFICATION.md            # API文档
│   │
│   ├── /components
│   │   └── /DataDistribution
│   │       ├── DataDistributionView.jsx    # 主组件
│   │       ├── DataDistributionView.less   # 样式文件
│   │       ├── example.jsx                 # 集成示例
│   │       └── README.md                   # 组件文档
│   │
│   ├── /config
│   │   └── dataSourceConfig.js             # 数据源配置
│   │
│   ├── /mockData
│   │   └── dataDistributionMock.js         # Mock数据
│   │
│   └── /services
│       └── dataDistributionService.js      # 服务层
│
├── DATA_DISTRIBUTION_README.md             # 本文件
├── QUICK_START.md                          # 快速开始
├── IMPLEMENTATION_SUMMARY.md               # 实现总结
└── INTEGRATION_CHECKLIST.md                # 集成检查清单
```

---

## ⚡ 快速开始（3分钟）

### 1️⃣ 确认环境

确保您的项目已经包含以下依赖：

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

✅ 这些依赖在您的 `package.json` 中已经存在！

### 2️⃣ 导入组件

```jsx
import React, { Component } from 'react';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

class App extends Component {
  render() {
    return <DataDistributionView />;
  }
}

export default App;
```

### 3️⃣ 运行项目

```bash
npm start
```

就这么简单！组件会使用 Mock 数据，无需后端即可运行。

---

## 🎨 核心功能

### 1. 四种数据视角

| 视角 | 说明 | 分类 |
|------|------|------|
| **安全视角** | 按数据安全等级查看 | 核心数据、重要数据、敏感数据、其它一般数据 |
| **业务视角** | 按业务分类查看 | 客户数据、保单数据、理赔数据、渠道数据、财务数据 |
| **属主视角** | 按数据拥有部门查看 | 团险事业部、营运部、客户管理部、财务部 |
| **数据目录视角** | 按数据目录分类查看 | 基础数据、主数据、交易数据、分析数据 |

### 2. 全局搜索

- **搜表** - 搜索表名，查看表信息
- **搜字段** - 搜索字段名，查看字段详情
- **搜指标** - 搜索业务经营指标和监管报告指标
- **搜标签** - 搜索客户标签、保单标签等

支持多选搜索类型，可同时搜索多种类型的数据。

### 3. 数据血缘图

- 使用 **ReactFlow 11.x** 展示数据流转关系
- **自动缩放适配** - 打开、查询、切换后自动适配容器
- **交互功能** - 拖拽、缩放、MiniMap 导航
- **动画效果** - 数据流转动画展示

### 4. 导出导入

**导出**:
- 数据安全分级
- 数据资产目录
- 指标数据资产
- 标签数据资产

**导入**:
- 支持 JSON 格式
- 支持 Excel 格式
- 拖拽上传

---

## 🔄 数据源配置

### Mock 模式（推荐开发使用）

```javascript
// /src/config/dataSourceConfig.js
export const DATA_SOURCE_MODE = 'mock';
```

**优点**:
- ✅ 无需后端
- ✅ 数据完整
- ✅ 立即可用
- ✅ 适合演示和开发

### API 模式（生产环境）

```javascript
// /src/config/dataSourceConfig.js
export const DATA_SOURCE_MODE = 'api';

export const API_CONFIG = {
  baseURL: 'http://your-backend-api.com',
  timeout: 30000,
};
```

**要求**:
- 后端实现所有接口（见 [API 文档](./src/api/API_SPECIFICATION.md)）
- 配置正确的 baseURL

**一键切换** - 修改配置文件即可切换数据源，无需修改组件代码！

---

## 🎯 使用场景

### 场景 1: 数据治理门户

作为数据治理平台的核心模块，展示企业数据资产分布情况。

```jsx
<Layout>
  <Sider>数据资产导航</Sider>
  <Content>
    <DataDistributionView />
  </Content>
</Layout>
```

### 场景 2: 独立数据分析工具

作为独立的数据分析工具，帮助数据分析师了解数据分布。

```jsx
<DataDistributionView />
```

### 场景 3: 数据血缘追踪

专注于数据血缘图功能，追踪数据流转路径。

```jsx
// 直接打开血缘图
handleViewLineage('customer_info', 'customer_id');
```

更多场景参考 [集成示例](./src/components/DataDistribution/example.jsx)

---

## 🛠️ 技术栈

| 技术 | 版本 | 说明 |
|------|------|------|
| React | 17.0.1 | UI 框架 |
| Ant Design | 3.26.19 | UI 组件库 |
| ReactFlow | 11.10.0 | 血缘图渲染 |
| Axios | 0.21.0 | HTTP 客户端 |
| Less | 2.7.3 | 样式预处理器 |

**无需安装额外依赖** - 所有依赖已包含在您的 `package.json` 中！

---

## 📊 Mock 数据

组件内置完整的 Mock 数据，包括：

- 4 种安全等级数据（核心、重要、敏感、一般）
- 5 种业务分类数据（客户、保单、理赔、渠道、财务）
- 4 个数据属主（团险事业部、营运部、客户管理部、财务部）
- 4 种数据目录分类（基础、主数据、交易、分析）
- 字段数据库（包含指标）
- 标签数据库
- 血缘图数据
- 详情数据

所有数据在 `/src/mockData/dataDistributionMock.js` 中，可根据需要自定义。

---

## 🎨 样式定制

### 主题色

默认使用**友邦红** `#B8123E`，可在以下位置修改：

1. **组件内联样式** - `/src/components/DataDistribution/DataDistributionView.jsx`
2. **Less 样式文件** - `/src/components/DataDistribution/DataDistributionView.less`

### 布局

使用内联 styles 对象，易于定制：

```jsx
const styles = {
  container: {
    padding: '24px',
    backgroundColor: '#f0f2f5',
  },
  // ... 其他样式
};
```

### 导航样式

- 左侧导航背景色: `#EAEAEB`
- 字体颜色: `#6F7277`

---

## 🔌 API 接口

### 接口清单

组件提供 6 组共 10 个 API 接口：

**数据分布** (4个):
- `GET /api/data-distribution/security` - 安全视角
- `GET /api/data-distribution/business` - 业务视角
- `GET /api/data-distribution/owner` - 属主视角
- `GET /api/data-distribution/catalog` - 数据目录视角

**功能接口** (6个):
- `GET /api/data-distribution/detail` - 详细数据
- `POST /api/data-distribution/search` - 全局搜索
- `GET /api/data-distribution/lineage` - 数据血缘图
- `GET /api/data-distribution/tags` - 标签详情
- `POST /api/data-distribution/export` - 导出数据
- `POST /api/data-distribution/import` - 导入数据

详细接口文档见 [API_SPECIFICATION.md](./src/api/API_SPECIFICATION.md)

---

## 🚀 ReactFlow 自动适配

### 核心特性

组件实现了智能的自动适配功能：

✅ **打开血缘图时** - 自动缩放适配容器  
✅ **查询后** - 每次查询新的血缘图后自动适配  
✅ **切换页面后** - 切换不同表或字段的血缘图时自动适配  

### 实现原理

```jsx
// 1. 初始化时自动适配
onReactFlowInit = (instance) => {
  this.setState({ reactFlowInstance: instance });
  this.fitViewToContainer();
};

// 2. 自动适配方法
fitViewToContainer = () => {
  if (this.state.reactFlowInstance) {
    this.state.reactFlowInstance.fitView({ 
      padding: 0.2,  // 20%边距
      duration: 400  // 400ms动画
    });
  }
};

// 3. 查询后自动调用
handleViewLineage = async (table, field) => {
  // 加载数据...
  setTimeout(() => {
    this.fitViewToContainer(); // 自动适配
  }, 100);
};
```

**无需手动调整** - 组件会自动处理所有适配逻辑！

---

## 📖 示例代码

### 基础使用

```jsx
import DataDistributionView from './components/DataDistribution/DataDistributionView';

<DataDistributionView />
```

### 在路由中使用

```jsx
import { Route } from 'react-router-dom';

<Route path="/data-distribution" component={DataDistributionView} />
```

### 在布局中使用

```jsx
<Layout>
  <Sider style={{ background: '#EAEAEB' }}>
    {/* 导航菜单 */}
  </Sider>
  <Content>
    <DataDistributionView />
  </Content>
</Layout>
```

### 权限控制

```jsx
class ProtectedView extends Component {
  state = { hasPermission: false };

  componentDidMount() {
    this.checkPermission();
  }

  render() {
    return this.state.hasPermission ? 
      <DataDistributionView /> : 
      <NoPermission />;
  }
}
```

更多示例见 [example.jsx](./src/components/DataDistribution/example.jsx)

---

## ❓ 常见问题

### Q: 需要安装额外的依赖吗？

**A**: 不需要！所有依赖已包含在您的 `package.json` 中。

### Q: 可以不使用后端吗？

**A**: 可以！默认使用 Mock 模式，无需后端即可运行。

### Q: 如何自定义 Mock 数据？

**A**: 直接修改 `/src/mockData/dataDistributionMock.js` 文件。

### Q: ReactFlow 血缘图不显示？

**A**: 确认已导入 ReactFlow 样式：`import 'reactflow/dist/style.css'`

### Q: 如何切换到 API 模式？

**A**: 修改 `/src/config/dataSourceConfig.js` 中的 `DATA_SOURCE_MODE` 为 `'api'`

### Q: 样式不生效？

**A**: 确认 Less Loader 已配置，且 `javascriptEnabled: true`

更多问题参见 [快速开始指南](./QUICK_START.md) 的常见问题部分。

---

## 🔍 故障排除

### 组件显示空白

1. 检查控制台错误
2. 确认依赖已安装 `npm install`
3. 确认数据源配置正确

### ReactFlow 不自动适配

1. 确认 Modal 高度已设置 `bodyStyle={{ height: '70vh' }}`
2. 检查 `reactFlowInstance` 是否正确初始化
3. 查看控制台是否有错误

### API 模式请求失败

1. 检查后端接口是否实现
2. 确认 `API_CONFIG.baseURL` 配置正确
3. 检查网络请求和 CORS 配置

---

## 📋 快速检查清单

开始使用前，快速检查以下项目：

- [ ] ✅ 依赖已安装（react, antd, reactflow, axios）
- [ ] ✅ 文件已复制到正确位置
- [ ] ✅ 数据源配置为 mock 模式
- [ ] ✅ Less Loader 已配置
- [ ] ✅ 组件已导入到项目中

详细检查清单见 [INTEGRATION_CHECKLIST.md](./INTEGRATION_CHECKLIST.md)

---

## 📞 获取帮助

### 文档资源

- 📖 [快速开始](./QUICK_START.md) - 快速集成指南
- 📖 [实现总结](./IMPLEMENTATION_SUMMARY.md) - 技术实现详解
- 📖 [组件文档](./src/components/DataDistribution/README.md) - 组件功能说明
- 📖 [API 文档](./src/api/API_SPECIFICATION.md) - 接口规范
- 📖 [集成示例](./src/components/DataDistribution/example.jsx) - 代码示例
- 📖 [检查清单](./INTEGRATION_CHECKLIST.md) - 集成检查

### 开发资源

- 💻 Mock 数据: `/src/mockData/dataDistributionMock.js`
- 💻 API 接口: `/src/api/dataDistributionApi.js`
- 💻 服务层: `/src/services/dataDistributionService.js`
- 💻 配置文件: `/src/config/dataSourceConfig.js`

---

## 🎉 开始使用

### 推荐步骤

1. **阅读快速开始** - [QUICK_START.md](./QUICK_START.md)
2. **查看示例代码** - [example.jsx](./src/components/DataDistribution/example.jsx)
3. **导入组件** - 在您的项目中导入 `DataDistributionView`
4. **运行测试** - `npm start` 启动项目
5. **自定义配置** - 根据需求调整样式和数据

### 3 分钟快速体验

```bash
# 1. 确保依赖已安装
npm install

# 2. 启动项目
npm start

# 3. 访问页面（根据您的路由配置）
# http://localhost:3000/data-distribution
```

---

## 📊 版本信息

- **组件版本**: 1.0.0
- **React**: 17.0.1
- **Ant Design**: 3.26.19
- **ReactFlow**: 11.10.0
- **创建日期**: 2024-01-01
- **更新日期**: 2024-01-01

---

## 🏆 特色功能

### 🎯 完全兼容

- ✅ React 17.x
- ✅ Ant Design 3.26.x
- ✅ 纯 JSX（无 TypeScript）
- ✅ Class Component
- ✅ 无 Tailwind CSS

### 🚀 开箱即用

- ✅ Mock 数据完整
- ✅ 无需后端
- ✅ 立即可用
- ✅ 一键切换 API 模式

### 🎨 高度可定制

- ✅ 内联样式易于修改
- ✅ Less 样式支持
- ✅ 友邦红主题
- ✅ 响应式布局

### 🔧 企业级功能

- ✅ 四种数据视角
- ✅ 全局搜索
- ✅ 数据血缘图
- ✅ 导出导入
- ✅ 权限控制（可扩展）

### 📊 智能适配

- ✅ ReactFlow 自动缩放
- ✅ 查询后自动适配
- ✅ 切换页面自动适配
- ✅ 响应式布局

---

## 🎊 总结

这是一个**生产就绪**的企业级数据分布组件：

- ✅ **即插即用** - 无需额外依赖
- ✅ **Mock 模式** - 无需后端即可使用
- ✅ **API 模式** - 一键切换真实接口
- ✅ **完整文档** - 详细的集成指南
- ✅ **示例代码** - 7 个实用示例
- ✅ **自动适配** - ReactFlow 智能缩放

**现在就开始使用吧！** 🚀

---

**祝您使用愉快！** 🎉
