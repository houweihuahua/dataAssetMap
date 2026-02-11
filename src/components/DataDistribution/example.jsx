/**
 * 数据分布组件集成示例
 * 
 * 本文件展示如何在现有的manager-platform项目中集成数据分布组件
 */

import React, { Component } from 'react';
import { Route, Switch, Redirect } from 'react-router-dom';
import { Layout, Menu, Icon } from 'antd';
import DataDistributionView from './DataDistributionView';

const { Header, Sider, Content } = Layout;

/**
 * 示例1: 作为独立页面使用
 */
class DataGovernancePage extends Component {
  render() {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Header style={{ background: '#B8123E', color: '#fff' }}>
          <h1 style={{ color: '#fff', margin: 0 }}>数据治理门户</h1>
        </Header>
        <Layout>
          <Sider width={200} style={{ background: '#EAEAEB' }}>
            <Menu
              mode="inline"
              defaultSelectedKeys={['data-distribution']}
              style={{ height: '100%', borderRight: 0, background: '#EAEAEB' }}
            >
              <Menu.Item key="home">
                <Icon type="home" />
                <span>首页</span>
              </Menu.Item>
              <Menu.SubMenu
                key="data-assets"
                title={
                  <span>
                    <Icon type="database" />
                    <span>数据资产</span>
                  </span>
                }
              >
                <Menu.Item key="data-map">数据地图</Menu.Item>
                <Menu.Item key="data-catalog">数据目录</Menu.Item>
                <Menu.Item key="data-distribution">数据分布</Menu.Item>
              </Menu.SubMenu>
              <Menu.Item key="data-quality">
                <Icon type="check-circle" />
                <span>数据质量</span>
              </Menu.Item>
              <Menu.Item key="data-standard">
                <Icon type="file-text" />
                <span>数据标准</span>
              </Menu.Item>
              <Menu.Item key="data-service">
                <Icon type="api" />
                <span>数据服务</span>
              </Menu.Item>
              <Menu.Item key="settings">
                <Icon type="setting" />
                <span>系统设置</span>
              </Menu.Item>
            </Menu>
          </Sider>
          <Layout style={{ padding: '0' }}>
            <Content style={{ background: '#f0f2f5', minHeight: 280 }}>
              <DataDistributionView />
            </Content>
          </Layout>
        </Layout>
      </Layout>
    );
  }
}

/**
 * 示例2: 在React Router中使用
 */
class AppRouter extends Component {
  render() {
    return (
      <Switch>
        <Route exact path="/" component={HomePage} />
        <Route path="/data-assets/distribution" component={DataDistributionView} />
        <Route path="/data-assets/map" component={DataMapView} />
        <Route path="/data-assets/catalog" component={DataCatalogView} />
        <Redirect to="/" />
      </Switch>
    );
  }
}

/**
 * 示例3: 在Tab中使用
 */
class DataAssetsPage extends Component {
  state = {
    activeTab: 'distribution',
  };

  handleTabChange = (key) => {
    this.setState({ activeTab: key });
  };

  render() {
    const { activeTab } = this.state;

    return (
      <div style={{ padding: '24px' }}>
        <Menu
          mode="horizontal"
          selectedKeys={[activeTab]}
          onClick={(e) => this.handleTabChange(e.key)}
          style={{ marginBottom: '24px' }}
        >
          <Menu.Item key="map">
            <Icon type="global" />
            数据地图
          </Menu.Item>
          <Menu.Item key="catalog">
            <Icon type="folder" />
            数据目录
          </Menu.Item>
          <Menu.Item key="distribution">
            <Icon type="bar-chart" />
            数据分布
          </Menu.Item>
        </Menu>

        {activeTab === 'distribution' && <DataDistributionView />}
        {activeTab === 'map' && <div>数据地图内容</div>}
        {activeTab === 'catalog' && <div>数据目录内容</div>}
      </div>
    );
  }
}

/**
 * 示例4: 配置数据源（在应用入口处配置）
 */
// 在 src/index.js 或 src/App.js 中

// 开发环境使用Mock数据
if (process.env.NODE_ENV === 'development') {
  // 已在 dataSourceConfig.js 中配置为 mock
  console.log('使用Mock数据模式');
}

// 生产环境使用API
if (process.env.NODE_ENV === 'production') {
  // 修改 dataSourceConfig.js 中的 DATA_SOURCE_MODE 为 'api'
  // 或通过环境变量覆盖
  console.log('使用API数据模式');
}

/**
 * 示例5: 自定义配置
 */
class CustomDataDistribution extends Component {
  componentDidMount() {
    // 可以通过props传递自定义配置
    // 或者在组件内部修改配置
  }

  render() {
    return (
      <div>
        {/* 可以在外层包裹自定义的Header、Footer等 */}
        <div style={{ background: '#B8123E', padding: '16px', color: '#fff' }}>
          <h2>数据资产 - 数据分布</h2>
        </div>
        
        <DataDistributionView />
        
        <div style={{ background: '#f0f2f5', padding: '16px', textAlign: 'center' }}>
          <p>© 2024 友邦保险 数据治理平台</p>
        </div>
      </div>
    );
  }
}

/**
 * 示例6: 权限控制
 */
class ProtectedDataDistribution extends Component {
  state = {
    hasPermission: false,
  };

  componentDidMount() {
    // 检查用户权限
    this.checkPermission();
  }

  checkPermission = async () => {
    // 调用权限检查API
    try {
      // const response = await checkUserPermission('data-distribution');
      // this.setState({ hasPermission: response.data.hasPermission });
      
      // Mock权限检查
      this.setState({ hasPermission: true });
    } catch (error) {
      console.error('权限检查失败', error);
      this.setState({ hasPermission: false });
    }
  };

  render() {
    const { hasPermission } = this.state;

    if (!hasPermission) {
      return (
        <div style={{ padding: '48px', textAlign: 'center' }}>
          <Icon type="lock" style={{ fontSize: '64px', color: '#999' }} />
          <h2>无访问权限</h2>
          <p>您没有访问数据分布页面的权限，请联系管理员</p>
        </div>
      );
    }

    return <DataDistributionView />;
  }
}

/**
 * 示例7: 响应式布局
 */
class ResponsiveDataDistribution extends Component {
  state = {
    collapsed: false,
  };

  toggle = () => {
    this.setState({
      collapsed: !this.state.collapsed,
    });
  };

  render() {
    return (
      <Layout style={{ minHeight: '100vh' }}>
        <Sider trigger={null} collapsible collapsed={this.state.collapsed}>
          <div className="logo" />
          <Menu theme="dark" mode="inline" defaultSelectedKeys={['1']}>
            <Menu.Item key="1">
              <Icon type="bar-chart" />
              <span>数据分布</span>
            </Menu.Item>
          </Menu>
        </Sider>
        <Layout>
          <Header style={{ background: '#fff', padding: 0 }}>
            <Icon
              className="trigger"
              type={this.state.collapsed ? 'menu-unfold' : 'menu-fold'}
              onClick={this.toggle}
              style={{ fontSize: '18px', padding: '0 24px', cursor: 'pointer' }}
            />
          </Header>
          <Content style={{ margin: '24px 16px', padding: 24, background: '#fff' }}>
            <DataDistributionView />
          </Content>
        </Layout>
      </Layout>
    );
  }
}

// 占位组件
const HomePage = () => <div>首页</div>;
const DataMapView = () => <div>数据地图</div>;
const DataCatalogView = () => <div>数据目录</div>;

// 导出示例
export {
  DataGovernancePage,
  AppRouter,
  DataAssetsPage,
  CustomDataDistribution,
  ProtectedDataDistribution,
  ResponsiveDataDistribution,
};

export default DataDistributionView;
