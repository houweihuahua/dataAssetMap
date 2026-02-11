# 数据分布组件集成检查清单

## 📋 集成前检查

### 环境检查

- [ ] Node.js 版本 >= 12.x
- [ ] npm 或 yarn 已安装
- [ ] 项目使用 React 17.x
- [ ] 项目使用 Ant Design 3.26.x

### 依赖检查

在 `package.json` 中确认以下依赖已存在：

```json
{
  "dependencies": {
    "react": "^17.0.1",              // ✅ 已存在
    "react-dom": "^17.0.1",          // ✅ 已存在
    "antd": "^3.26.19",              // ✅ 已存在
    "@ant-design/icons": "^4.8.0",   // ✅ 已存在
    "reactflow": "^11.10.0",         // ✅ 已存在
    "axios": "^0.21.0",              // ✅ 已存在
    "react-router-dom": "^5.2.0"     // ✅ 已存在（可选）
  }
}
```

- [ ] 所有依赖已安装
- [ ] 运行 `npm install` 确保依赖完整

---

## 📁 文件检查

### 核心文件确认

- [ ] `/src/components/DataDistribution/DataDistributionView.jsx` - 主组件
- [ ] `/src/components/DataDistribution/DataDistributionView.less` - 样式文件
- [ ] `/src/mockData/dataDistributionMock.js` - Mock 数据
- [ ] `/src/api/dataDistributionApi.js` - API 接口定义
- [ ] `/src/services/dataDistributionService.js` - 服务层
- [ ] `/src/config/dataSourceConfig.js` - 配置文件

### 文档文件确认

- [ ] `/QUICK_START.md` - 快速开始指南
- [ ] `/IMPLEMENTATION_SUMMARY.md` - 实现总结
- [ ] `/src/components/DataDistribution/README.md` - 组件文档
- [ ] `/src/api/API_SPECIFICATION.md` - API 文档
- [ ] `/src/components/DataDistribution/example.jsx` - 集成示例

---

## ⚙️ 配置检查

### 数据源配置

打开 `/src/config/dataSourceConfig.js` 确认：

```javascript
// Mock 模式（推荐开发环境）
export const DATA_SOURCE_MODE = 'mock';

// 或 API 模式（生产环境）
// export const DATA_SOURCE_MODE = 'api';
// export const API_CONFIG = {
//   baseURL: 'http://your-backend-api.com',
//   timeout: 30000,
// };
```

- [ ] 数据源模式已配置（默认 mock）
- [ ] 如使用 API 模式，baseURL 已配置

### Webpack 配置检查

确认 `webpack.config.js` 或 `config/webpack.config.js` 中包含：

1. **Less Loader**:

```javascript
{
  test: /\.less$/,
  use: [
    'style-loader',
    'css-loader',
    {
      loader: 'less-loader',
      options: {
        javascriptEnabled: true, // Ant Design 需要
      },
    },
  ],
}
```

- [ ] Less Loader 已配置
- [ ] `javascriptEnabled: true` 已设置

2. **CSS Loader**:

```javascript
{
  test: /\.css$/,
  use: ['style-loader', 'css-loader'],
}
```

- [ ] CSS Loader 已配置（ReactFlow 需要）

### Babel 配置检查

确认 `.babelrc` 或 `babel.config.js` 中包含：

```json
{
  "presets": [
    "@babel/preset-env",
    "@babel/preset-react"
  ],
  "plugins": [
    "@babel/plugin-proposal-optional-chaining",
    "@babel/plugin-proposal-nullish-coalescing-operator",
    ["import", { "libraryName": "antd", "style": true }]
  ]
}
```

- [ ] React preset 已配置
- [ ] Ant Design babel-plugin-import 已配置

---

## 🎨 样式检查

### 主题色配置

确认友邦红主题色 `#B8123E` 在以下位置：

1. **组件内联样式** (`DataDistributionView.jsx`):

```javascript
const styles = {
  viewButtonActive: {
    backgroundColor: '#B8123E', // ✅
    borderColor: '#B8123E',     // ✅
  },
  fieldCount: {
    color: '#B8123E',           // ✅
  },
  // ...
};
```

- [ ] 主题色已应用到按钮
- [ ] 主题色已应用到数字显示
- [ ] 主题色已应用到其他关键元素

2. **Less 样式文件** (`DataDistributionView.less`):

```less
.ant-btn-primary {
  background-color: #B8123E; // ✅
  border-color: #B8123E;     // ✅
}

.ant-checkbox-checked .ant-checkbox-inner {
  background-color: #B8123E; // ✅
  border-color: #B8123E;     // ✅
}

.react-flow__edge-path {
  stroke: #B8123E;           // ✅
}
```

- [ ] Ant Design 组件主题色已覆盖
- [ ] ReactFlow 主题色已定制

### 导航栏样式配置

确认左侧导航样式：

- [ ] 背景色: `#EAEAEB` (浅灰)
- [ ] 字体色: `#6F7277` (深灰)

---

## 🔌 集成检查

### 方式 1: 独立页面

```jsx
import DataDistributionView from './components/DataDistribution/DataDistributionView';

function App() {
  return <DataDistributionView />;
}
```

- [ ] 组件导入成功
- [ ] 页面渲染正常
- [ ] 无控制台错误

### 方式 2: 路由集成

```jsx
import { Route } from 'react-router-dom';
import DataDistributionView from './components/DataDistribution/DataDistributionView';

<Route path="/data-assets/distribution" component={DataDistributionView} />
```

- [ ] 路由配置正确
- [ ] 页面跳转正常
- [ ] URL 参数正确

### 方式 3: 布局集成

```jsx
<Layout>
  <Sider style={{ background: '#EAEAEB' }}>
    {/* 菜单 */}
  </Sider>
  <Content>
    <DataDistributionView />
  </Content>
</Layout>
```

- [ ] 布局显示正常
- [ ] 导航和内容区域正确
- [ ] 响应式布局正常

---

## 🧪 功能测试

### 基础功能

- [ ] **视角切换**: 安全视角 → 业务视角 → 属主视角 → 数据目录视角
- [ ] **卡片显示**: 所有卡片正确显示数量和占比
- [ ] **卡片点击**: 点击卡片能打开详情弹窗
- [ ] **详情弹窗**: 显示系统、表、字段信息

### 搜索功能

- [ ] **搜索类型勾选**: 可以勾选/取消勾选搜索类型
- [ ] **搜表**: 输入表名能搜索到结果
- [ ] **搜字段**: 输入字段名能搜索到结果
- [ ] **搜指标**: 输入指标名能搜索到结果，显示专用表格
- [ ] **搜标签**: 输入标签名能搜索到结果

### 血缘图功能

- [ ] **打开血缘图**: 点击"查看血缘"能打开血缘图弹窗
- [ ] **自动适配**: 血缘图打开时自动缩放适配容器
- [ ] **节点显示**: 节点和边正确显示
- [ ] **交互功能**: 可以拖拽、缩放、导航
- [ ] **查询后适配**: 切换不同表/字段后自动重新适配

### 导出导入功能

- [ ] **导出弹窗**: 点击"导出"能打开导出弹窗
- [ ] **选择导出类型**: 可以勾选多个导出类型
- [ ] **执行导出**: 点击"导出"能下载文件（Mock 模式下载 JSON）
- [ ] **导入弹窗**: 点击"导入"能打开导入弹窗
- [ ] **文件上传**: 可以选择或拖拽文件上传

### 详情弹窗功能

- [ ] **系统分组**: 详情按系统分组显示
- [ ] **表格展示**: 字段信息以表格形式展示
- [ ] **滚动功能**: 内容区域可滚动
- [ ] **操作按钮**: "查看血缘"按钮可点击
- [ ] **关闭弹窗**: 点击关闭或遮罩能关闭弹窗

---

## 🌐 API 模式检查（可选）

如果要切换到 API 模式，确认：

### 后端接口

- [ ] 所有接口已实现（参考 `/src/api/API_SPECIFICATION.md`）
- [ ] 接口返回格式符合规范
- [ ] CORS 已配置（如跨域）
- [ ] 认证机制已实现（如需要）

### 前端配置

- [ ] `dataSourceConfig.js` 中 `DATA_SOURCE_MODE = 'api'`
- [ ] `API_CONFIG.baseURL` 配置正确
- [ ] 网络请求能正常返回数据
- [ ] 错误处理正常工作

---

## 📊 Mock 数据检查

确认 Mock 数据完整性：

- [ ] `securityData` - 安全视角数据（4条）
- [ ] `businessData` - 业务视角数据（5条）
- [ ] `ownerData` - 属主视角数据（4条）
- [ ] `catalogData` - 数据目录视角数据（4条）
- [ ] `fieldDatabase` - 字段数据库（包含指标）
- [ ] `tagDatabase` - 标签数据库
- [ ] `securityDetailData` - 安全视角详情数据
- [ ] `businessDetailData` - 业务视角详情数据
- [ ] `lineageGraphData` - 血缘图数据

---

## 🎯 性能检查

### 渲染性能

- [ ] 首次加载时间 < 2秒
- [ ] 视角切换流畅无卡顿
- [ ] 弹窗打开/关闭动画流畅
- [ ] 表格滚动流畅

### 内存占用

- [ ] 打开弹窗后关闭，内存正常释放
- [ ] 长时间使用无内存泄漏
- [ ] ReactFlow 实例正确清理

### 网络请求（API 模式）

- [ ] 请求合并，避免重复请求
- [ ] 加载状态正确显示
- [ ] 错误处理友好

---

## 🔒 安全检查

### 数据安全

- [ ] Mock 数据不包含真实敏感信息
- [ ] API 接口需要认证（如使用 API 模式）
- [ ] 导出数据有权限控制

### XSS 防护

- [ ] 用户输入已转义（Ant Design 默认处理）
- [ ] 动态内容安全渲染

---

## 📱 响应式检查

### 桌面端

- [ ] 1920x1080 显示正常
- [ ] 1366x768 显示正常
- [ ] 布局自适应

### 平板端

- [ ] iPad (1024x768) 显示正常
- [ ] 横屏/竖屏切换正常

### 移动端（可选）

- [ ] 移动端布局适配
- [ ] 触摸交互正常

---

## 🐛 错误处理检查

### 用户错误

- [ ] 搜索关键词为空时有提示
- [ ] 未选择搜索类型时有提示
- [ ] 未选择导出类型时有提示

### 网络错误（API 模式）

- [ ] 网络请求失败有错误提示
- [ ] 超时处理正确
- [ ] 错误信息友好

### 数据错误

- [ ] 数据为空时有空状态提示
- [ ] 数据格式错误有容错处理

---

## 📝 文档检查

- [ ] `/QUICK_START.md` 已阅读
- [ ] `/IMPLEMENTATION_SUMMARY.md` 已阅读
- [ ] `/src/components/DataDistribution/README.md` 已阅读
- [ ] `/src/api/API_SPECIFICATION.md` 已阅读（如使用 API 模式）
- [ ] `/src/components/DataDistribution/example.jsx` 已参考

---

## ✅ 最终检查

### 开发环境

- [ ] `npm start` 启动成功
- [ ] 无编译错误
- [ ] 无控制台警告（允许合理的警告）
- [ ] 热更新正常工作

### 生产构建

- [ ] `npm run build` 构建成功
- [ ] 构建产物大小合理
- [ ] 生产模式运行正常

### 代码质量

- [ ] 代码格式统一（使用 Prettier）
- [ ] 无明显的代码问题（使用 ESLint）
- [ ] 注释完整清晰

---

## 🚀 上线前最终确认

- [ ] 所有功能已测试通过
- [ ] 性能表现良好
- [ ] 无已知 Bug
- [ ] 文档已更新
- [ ] 团队成员已培训
- [ ] 数据源配置正确（Mock 或 API）
- [ ] 备份计划已准备

---

## 📞 问题排查

### 如果遇到问题

1. **查看文档**
   - [ ] 检查 `/QUICK_START.md` 的常见问题部分
   - [ ] 查看组件文档中的故障排除

2. **检查控制台**
   - [ ] 查看浏览器控制台错误信息
   - [ ] 查看网络请求是否正常

3. **验证配置**
   - [ ] 确认 `dataSourceConfig.js` 配置正确
   - [ ] 确认 webpack 配置正确

4. **重新安装**
   ```bash
   rm -rf node_modules
   npm install
   npm start
   ```

5. **参考示例**
   - [ ] 对照 `example.jsx` 检查集成方式

---

## 📋 检查清单总结

### 必须完成（Mock 模式）

- [x] 环境和依赖检查
- [x] 核心文件确认
- [x] 数据源配置为 Mock
- [x] 基础功能测试
- [x] 样式显示正常

### 可选完成（API 模式）

- [ ] 后端接口实现
- [ ] API 配置更新
- [ ] 网络请求测试
- [ ] 生产环境部署

---

**完成以上检查清单后，组件即可正常使用！** ✅

**祝您集成顺利！** 🎉
