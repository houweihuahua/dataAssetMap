import React, { Component } from 'react';
import { Card, Button, Checkbox, Input, Modal, Table, Icon, message, Upload, Select } from 'antd';
import ReactFlow, { Background, Controls, MiniMap } from 'reactflow';
import 'reactflow/dist/style.css';
import * as dataService from '../../services/dataDistributionService';
import './DataDistributionView.less';

const { Search } = Input;
const { Option } = Select;

class DataDistributionView extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // 视角选择
      activeView: 'security',
      
      // 数据
      securityData: [],
      businessData: [],
      ownerData: [],
      catalogData: [],
      
      // 搜索
      searchKeyword: '',
      searchTypes: ['table', 'field'],
      searchResults: null,
      
      // 弹窗
      detailModalVisible: false,
      lineageModalVisible: false,
      tagModalVisible: false,
      exportModalVisible: false,
      importModalVisible: false,
      
      // 当前选中的数据
      currentView: '',
      currentCategory: '',
      detailData: null,
      lineageData: null,
      tagData: [],
      
      // 导出导入
      exportTypes: ['security'],
      
      // 加载状态
      loading: false,
      
      // ReactFlow
      reactFlowInstance: null,
    };
    
    this.reactFlowWrapper = React.createRef();
  }

  componentDidMount() {
    this.loadAllData();
  }

  // 加载所有数据
  loadAllData = async () => {
    this.setState({ loading: true });
    try {
      const [security, business, owner, catalog] = await Promise.all([
        dataService.fetchSecurityDistribution(),
        dataService.fetchBusinessDistribution(),
        dataService.fetchOwnerDistribution(),
        dataService.fetchCatalogDistribution(),
      ]);
      
      this.setState({
        securityData: security.data,
        businessData: business.data,
        ownerData: owner.data,
        catalogData: catalog.data,
        loading: false,
      });
    } catch (error) {
      message.error('数据加载失败');
      this.setState({ loading: false });
    }
  };

  // 切换视角
  handleViewChange = (view) => {
    this.setState({ activeView: view });
  };

  // 卡片点击
  handleCardClick = async (view, category) => {
    this.setState({ loading: true, currentView: view, currentCategory: category });
    try {
      const response = await dataService.fetchDetailData(view, category);
      this.setState({
        detailData: response.data,
        detailModalVisible: true,
        loading: false,
      });
    } catch (error) {
      message.error('详情加载失败');
      this.setState({ loading: false });
    }
  };

  // 全局搜索
  handleSearch = async (value) => {
    if (!value.trim()) {
      message.warning('请输入搜索关键词');
      return;
    }
    
    if (this.state.searchTypes.length === 0) {
      message.warning('请至少选择一种搜索类型');
      return;
    }

    this.setState({ loading: true });
    try {
      const response = await dataService.performGlobalSearch(value, this.state.searchTypes);
      this.setState({
        searchResults: response.data,
        searchKeyword: value,
        loading: false,
      });
    } catch (error) {
      message.error('搜索失败');
      this.setState({ loading: false });
    }
  };

  // 搜索类型变更
  handleSearchTypeChange = (checkedValues) => {
    this.setState({ searchTypes: checkedValues });
  };

  // 查看血缘
  handleViewLineage = async (table, field) => {
    this.setState({ loading: true });
    try {
      const response = await dataService.fetchLineageGraph(table, field);
      this.setState({
        lineageData: response.data,
        lineageModalVisible: true,
        loading: false,
      });
      
      // 等待Modal渲染后再自动适配
      setTimeout(() => {
        this.fitViewToContainer();
      }, 100);
    } catch (error) {
      message.error('血缘图加载失败');
      this.setState({ loading: false });
    }
  };

  // ReactFlow 自动适配容器
  fitViewToContainer = () => {
    if (this.state.reactFlowInstance) {
      this.state.reactFlowInstance.fitView({ padding: 0.2, duration: 400 });
    }
  };

  // ReactFlow 初始化
  onReactFlowInit = (instance) => {
    this.setState({ reactFlowInstance: instance });
    this.fitViewToContainer();
  };

  // 查看标签
  handleViewTags = async (category) => {
    this.setState({ loading: true });
    try {
      const response = await dataService.fetchTagDetails(category);
      this.setState({
        tagData: response.data,
        tagModalVisible: true,
        loading: false,
      });
    } catch (error) {
      message.error('标签加载失败');
      this.setState({ loading: false });
    }
  };

  // 导出
  handleExport = async () => {
    if (this.state.exportTypes.length === 0) {
      message.warning('请至少选择一项导出内容');
      return;
    }

    try {
      const response = await dataService.performExport(this.state.exportTypes);
      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');
      link.href = url;
      link.download = `数据分布导出_${new Date().getTime()}.json`;
      link.click();
      window.URL.revokeObjectURL(url);
      message.success('导出成功');
      this.setState({ exportModalVisible: false });
    } catch (error) {
      message.error('导出失败');
    }
  };

  // 导入
  handleImport = async (file) => {
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await dataService.performImport(formData);
      message.success(response.data.message || '导入成功');
      this.setState({ importModalVisible: false });
      this.loadAllData(); // 重新加载数据
    } catch (error) {
      message.error('导入失败');
    }
    
    return false; // 阻止自动上传
  };

  // 关闭弹窗
  handleCloseModal = (modalName) => {
    this.setState({ [modalName]: false });
  };

  // 渲染视角按钮
  renderViewButtons = () => {
    const { activeView } = this.state;
    const views = [
      { key: 'security', icon: 'safety', label: '安全视角' },
      { key: 'business', icon: 'appstore', label: '业务视角' },
      { key: 'owner', icon: 'user', label: '属主视角' },
      { key: 'catalog', icon: 'folder', label: '数据目录视角' },
    ];

    return (
      <div style={styles.viewButtons}>
        {views.map(view => (
          <Button
            key={view.key}
            type={activeView === view.key ? 'primary' : 'default'}
            size="large"
            onClick={() => this.handleViewChange(view.key)}
            style={{
              ...styles.viewButton,
              ...(activeView === view.key ? styles.viewButtonActive : {}),
            }}
          >
            <Icon type={view.icon} />
            {view.label}
          </Button>
        ))}
      </div>
    );
  };

  // 渲染搜索区域
  renderSearchArea = () => {
    const { searchTypes } = this.state;
    
    const searchOptions = [
      { label: '搜表', value: 'table' },
      { label: '搜字段', value: 'field' },
      { label: '搜指标', value: 'metric' },
      { label: '搜标签', value: 'tag' },
    ];

    return (
      <Card style={styles.searchCard}>
        <div style={styles.searchContainer}>
          <div style={styles.searchTypeContainer}>
            <Checkbox.Group
              options={searchOptions}
              value={searchTypes}
              onChange={this.handleSearchTypeChange}
            />
          </div>
          <Search
            placeholder="输入关键词搜索..."
            enterButton="搜索"
            size="large"
            onSearch={this.handleSearch}
            style={styles.searchInput}
          />
          <div style={styles.actionButtons}>
            <Button
              icon="export"
              size="large"
              onClick={() => this.setState({ exportModalVisible: true })}
              style={styles.actionButton}
            >
              导出
            </Button>
            <Button
              icon="import"
              size="large"
              onClick={() => this.setState({ importModalVisible: true })}
              style={styles.actionButton}
            >
              导入
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  // 渲染安全视角卡片
  renderSecurityCards = () => {
    const { securityData } = this.state;
    const topData = securityData.filter(item => item.position === 'top');
    const bottomData = securityData.filter(item => item.position === 'bottom');

    return (
      <div style={styles.cardsContainer}>
        <div style={styles.cardsRow}>
          {topData.map((item, index) => this.renderSecurityCard(item, index))}
        </div>
        <div style={styles.cardsRow}>
          {bottomData.map((item, index) => this.renderSecurityCard(item, index))}
        </div>
      </div>
    );
  };

  renderSecurityCard = (item, index) => {
    return (
      <Card
        key={index}
        hoverable
        onClick={() => this.handleCardClick('security', item.level)}
        style={styles.card}
        bodyStyle={styles.cardBody}
      >
        <div style={styles.cardHeader}>
          <div style={{ ...styles.colorBar, backgroundColor: item.color }} />
          <h3 style={styles.cardTitle}>{item.level}</h3>
          <Icon type="right" style={styles.cardIcon} />
        </div>
        <div style={styles.cardContent}>
          <div style={styles.cardMain}>
            <div style={styles.fieldCount}>{item.fieldCount}</div>
            <div style={styles.fieldLabel}>字段数量</div>
            <div style={styles.systemList}>{item.systems.join('、')}</div>
          </div>
          <div style={styles.cardPercentage}>
            <div style={styles.percentageValue}>{item.percentage}%</div>
            <div style={styles.percentageLabel}>占比</div>
          </div>
        </div>
      </Card>
    );
  };

  // 渲染业务视角卡片
  renderBusinessCards = () => {
    const { businessData } = this.state;

    return (
      <div style={styles.businessCardsContainer}>
        {businessData.map((item, index) => this.renderBusinessCard(item, index))}
      </div>
    );
  };

  renderBusinessCard = (item, index) => {
    return (
      <Card
        key={index}
        hoverable
        onClick={() => this.handleCardClick('business', item.category)}
        style={styles.card}
        bodyStyle={styles.cardBody}
      >
        <div style={styles.cardHeader}>
          <div style={styles.iconContainer}>
            <div style={{ ...styles.iconBox, backgroundColor: item.color }}>
              <Icon type={item.icon} style={styles.icon} />
            </div>
            <h3 style={styles.cardTitle}>{item.category}</h3>
          </div>
          <Icon type="right" style={styles.cardIcon} />
        </div>
        <div style={styles.cardContent}>
          <div style={styles.cardMain}>
            <div style={styles.fieldCount}>{item.fieldCount}</div>
            <div style={styles.fieldLabel}>字段数量</div>
            <div style={styles.systemList}>{item.systems.join('、')}</div>
          </div>
          <div style={styles.cardPercentage}>
            <div style={styles.percentageValue}>{item.percentage}%</div>
            <div style={styles.percentageLabel}>占比</div>
          </div>
        </div>
      </Card>
    );
  };

  // 渲染属主视角卡片
  renderOwnerCards = () => {
    const { ownerData } = this.state;

    return (
      <div style={styles.ownerCardsContainer}>
        {ownerData.map((item, index) => this.renderOwnerCard(item, index))}
      </div>
    );
  };

  renderOwnerCard = (item, index) => {
    return (
      <Card
        key={index}
        hoverable
        onClick={() => this.handleCardClick('owner', item.owner)}
        style={styles.card}
        bodyStyle={styles.cardBody}
      >
        <div style={styles.cardHeader}>
          <div style={styles.iconContainer}>
            <div style={{ ...styles.iconBox, backgroundColor: item.color }}>
              <Icon type={item.icon} style={styles.icon} />
            </div>
            <h3 style={styles.cardTitle}>{item.owner}</h3>
          </div>
          <Icon type="right" style={styles.cardIcon} />
        </div>
        <div style={styles.cardContent}>
          <div style={styles.statsContainer}>
            <div style={styles.statItem}>
              <div style={styles.statValue}>{item.fieldCount}</div>
              <div style={styles.statLabel}>字段数</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statValue}>{item.tableCount}</div>
              <div style={styles.statLabel}>表数</div>
            </div>
          </div>
          <div style={styles.systemList}>{item.systems.join('、')}</div>
        </div>
      </Card>
    );
  };

  // 渲染数据目录视角卡片
  renderCatalogCards = () => {
    const { catalogData } = this.state;

    return (
      <div style={styles.businessCardsContainer}>
        {catalogData.map((item, index) => this.renderCatalogCard(item, index))}
      </div>
    );
  };

  renderCatalogCard = (item, index) => {
    return (
      <Card
        key={index}
        hoverable
        onClick={() => this.handleCardClick('catalog', item.category)}
        style={styles.card}
        bodyStyle={styles.cardBody}
      >
        <div style={styles.cardHeader}>
          <div style={styles.iconContainer}>
            <div style={{ ...styles.iconBox, backgroundColor: item.color }}>
              <Icon type={item.icon} style={styles.icon} />
            </div>
            <h3 style={styles.cardTitle}>{item.category}</h3>
          </div>
          <Icon type="right" style={styles.cardIcon} />
        </div>
        <div style={styles.cardContent}>
          <div style={styles.statsContainer}>
            <div style={styles.statItem}>
              <div style={styles.statValue}>{item.fieldCount}</div>
              <div style={styles.statLabel}>字段数</div>
            </div>
            <div style={styles.statItem}>
              <div style={styles.statValue}>{item.tableCount}</div>
              <div style={styles.statLabel}>表数</div>
            </div>
          </div>
          <div style={styles.systemList}>{item.systems.join('、')}</div>
        </div>
      </Card>
    );
  };

  // 渲染详情弹窗
  renderDetailModal = () => {
    const { detailModalVisible, detailData, currentCategory } = this.state;
    
    if (!detailData) return null;

    const columns = [
      { title: '字段名', dataIndex: 'name', key: 'name', width: 150 },
      { title: '中文名', dataIndex: 'cnName', key: 'cnName', width: 150 },
      { title: '分类', dataIndex: 'classification', key: 'classification', width: 120 },
      { title: '显示属性', dataIndex: 'displayAttr', key: 'displayAttr', width: 150 },
      { title: '数据Owner', dataIndex: 'dataOwner', key: 'dataOwner', width: 120 },
      {
        title: '操作',
        key: 'action',
        width: 100,
        render: (text, record) => (
          <Button
            type="link"
            size="small"
            onClick={(e) => {
              e.stopPropagation();
              this.handleViewLineage(record.table || currentCategory, record.name);
            }}
          >
            查看血缘
          </Button>
        ),
      },
    ];

    return (
      <Modal
        title={`${currentCategory} - 详细信息`}
        visible={detailModalVisible}
        onCancel={() => this.handleCloseModal('detailModalVisible')}
        footer={null}
        width={1000}
        bodyStyle={{ maxHeight: '70vh', overflow: 'auto' }}
      >
        {detailData.systems && detailData.systems.map((system, sysIndex) => (
          <div key={sysIndex} style={styles.systemSection}>
            <h3 style={styles.systemTitle}>
              {system.system} 
              <span style={styles.systemStats}>
                （{system.tableCount}张表，{system.fieldCount}个字段）
              </span>
            </h3>
            {system.tables && system.tables.map((table, tableIndex) => (
              <div key={tableIndex} style={styles.tableSection}>
                <div style={styles.tableHeader}>
                  <span style={styles.tableName}>
                    {table.table} ({table.tableCnName})
                  </span>
                  <Button
                    type="primary"
                    size="small"
                    onClick={() => this.handleViewLineage(table.table)}
                  >
                    查看血缘图
                  </Button>
                </div>
                <Table
                  columns={columns}
                  dataSource={table.fields}
                  rowKey="name"
                  pagination={false}
                  size="small"
                  bordered
                />
              </div>
            ))}
          </div>
        ))}
      </Modal>
    );
  };

  // 渲染血缘图弹窗
  renderLineageModal = () => {
    const { lineageModalVisible, lineageData } = this.state;
    
    if (!lineageData) return null;

    return (
      <Modal
        title="数据血缘图"
        visible={lineageModalVisible}
        onCancel={() => this.handleCloseModal('lineageModalVisible')}
        footer={null}
        width={1200}
        bodyStyle={{ height: '70vh', padding: 0 }}
        afterClose={() => {
          this.setState({ reactFlowInstance: null });
        }}
      >
        <div ref={this.reactFlowWrapper} style={{ width: '100%', height: '100%' }}>
          <ReactFlow
            nodes={lineageData.nodes}
            edges={lineageData.edges}
            onInit={this.onReactFlowInit}
            fitView
            attributionPosition="bottom-left"
          >
            <Background />
            <Controls />
            <MiniMap />
          </ReactFlow>
        </div>
      </Modal>
    );
  };

  // 渲染搜索结果
  renderSearchResults = () => {
    const { searchResults, searchKeyword, searchTypes } = this.state;
    
    if (!searchResults) return null;

    return (
      <Card title={`搜索结果：${searchKeyword}`} style={styles.resultsCard}>
        {searchTypes.includes('metric') && searchResults.metrics && searchResults.metrics.length > 0 && (
          <div style={styles.resultSection}>
            <h3 style={styles.resultTitle}>指标（{searchResults.metrics.length}）</h3>
            <Table
              columns={[
                { title: '主题', dataIndex: 'metricTheme', key: 'metricTheme' },
                { title: '二级分类', dataIndex: 'metricCategory', key: 'metricCategory' },
                { title: '指标Owner', dataIndex: 'metricOwner', key: 'metricOwner' },
                { title: '指标中文名称', dataIndex: 'metricCnName', key: 'metricCnName' },
                { title: '业务口径', dataIndex: 'businessDefinition', key: 'businessDefinition' },
                { title: '计算公式', dataIndex: 'calculationFormula', key: 'calculationFormula' },
              ]}
              dataSource={searchResults.metrics}
              rowKey="name"
              pagination={{ pageSize: 10 }}
              size="small"
              scroll={{ x: 1200 }}
            />
          </div>
        )}
        
        {searchTypes.includes('field') && searchResults.fields && searchResults.fields.length > 0 && (
          <div style={styles.resultSection}>
            <h3 style={styles.resultTitle}>字段（{searchResults.fields.length}）</h3>
            <Table
              columns={[
                { title: '字段名', dataIndex: 'name', key: 'name' },
                { title: '表名', dataIndex: 'table', key: 'table' },
                { title: '所属系统', dataIndex: 'system', key: 'system' },
                { title: '安全等级', dataIndex: 'securityLevel', key: 'securityLevel' },
                { title: '业务分类', dataIndex: 'businessCategory', key: 'businessCategory' },
                { title: '数据Owner', dataIndex: 'owner', key: 'owner' },
                {
                  title: '操作',
                  key: 'action',
                  render: (text, record) => (
                    <Button
                      type="link"
                      size="small"
                      onClick={() => this.handleViewLineage(record.table, record.name)}
                    >
                      查看血缘
                    </Button>
                  ),
                },
              ]}
              dataSource={searchResults.fields}
              rowKey="name"
              pagination={{ pageSize: 10 }}
              size="small"
            />
          </div>
        )}
        
        {searchTypes.includes('table') && searchResults.tables && searchResults.tables.length > 0 && (
          <div style={styles.resultSection}>
            <h3 style={styles.resultTitle}>表（{searchResults.tables.length}）</h3>
            <Table
              columns={[
                { title: '表名', dataIndex: 'table', key: 'table' },
                { title: '所属系统', dataIndex: 'system', key: 'system' },
                { title: '字段数', dataIndex: 'fieldCount', key: 'fieldCount' },
                {
                  title: '操作',
                  key: 'action',
                  render: (text, record) => (
                    <Button
                      type="link"
                      size="small"
                      onClick={() => this.handleViewLineage(record.table)}
                    >
                      查看血缘
                    </Button>
                  ),
                },
              ]}
              dataSource={searchResults.tables}
              rowKey="table"
              pagination={{ pageSize: 10 }}
              size="small"
            />
          </div>
        )}
        
        {searchTypes.includes('tag') && searchResults.tags && searchResults.tags.length > 0 && (
          <div style={styles.resultSection}>
            <h3 style={styles.resultTitle}>标签（{searchResults.tags.length}）</h3>
            <Table
              columns={[
                { title: '标签名称', dataIndex: 'tagName', key: 'tagName' },
                { title: '标签分类', dataIndex: 'category', key: 'category' },
                { title: '应用次数', dataIndex: 'applyCount', key: 'applyCount' },
                { title: '所属系统', dataIndex: 'systems', key: 'systems', render: (systems) => systems.join('、') },
                { title: '描述', dataIndex: 'description', key: 'description' },
              ]}
              dataSource={searchResults.tags}
              rowKey="tagName"
              pagination={{ pageSize: 10 }}
              size="small"
            />
          </div>
        )}
      </Card>
    );
  };

  // 渲染导出弹窗
  renderExportModal = () => {
    const { exportModalVisible, exportTypes } = this.state;
    
    const exportOptions = [
      { label: '数据安全分级', value: 'security' },
      { label: '数据资产目录', value: 'catalog' },
      { label: '指标数据资产', value: 'metrics' },
      { label: '标签数据资产', value: 'tags' },
    ];

    return (
      <Modal
        title="导出数据"
        visible={exportModalVisible}
        onCancel={() => this.handleCloseModal('exportModalVisible')}
        onOk={this.handleExport}
        okText="导出"
        cancelText="取消"
      >
        <div style={styles.modalContent}>
          <p style={styles.modalLabel}>请选择要导出的内容：</p>
          <Checkbox.Group
            options={exportOptions}
            value={exportTypes}
            onChange={(values) => this.setState({ exportTypes: values })}
            style={styles.checkboxGroup}
          />
        </div>
      </Modal>
    );
  };

  // 渲染导入弹窗
  renderImportModal = () => {
    const { importModalVisible } = this.state;

    return (
      <Modal
        title="导入数据"
        visible={importModalVisible}
        onCancel={() => this.handleCloseModal('importModalVisible')}
        footer={null}
      >
        <div style={styles.modalContent}>
          <Upload.Dragger
            name="file"
            accept=".json,.xlsx,.xls"
            beforeUpload={this.handleImport}
            showUploadList={false}
          >
            <p className="ant-upload-drag-icon">
              <Icon type="inbox" />
            </p>
            <p className="ant-upload-text">点击或拖拽文件到此区域上传</p>
            <p className="ant-upload-hint">
              支持JSON、Excel格式文件
            </p>
          </Upload.Dragger>
        </div>
      </Modal>
    );
  };

  render() {
    const { activeView, loading, searchResults } = this.state;

    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.pageTitle}>数据分布</h2>
          {this.renderViewButtons()}
        </div>

        {this.renderSearchArea()}

        {searchResults && this.renderSearchResults()}

        <div style={styles.content}>
          {loading ? (
            <div style={styles.loading}>
              <Icon type="loading" style={{ fontSize: 48, color: '#B8123E' }} />
            </div>
          ) : (
            <>
              {activeView === 'security' && this.renderSecurityCards()}
              {activeView === 'business' && this.renderBusinessCards()}
              {activeView === 'owner' && this.renderOwnerCards()}
              {activeView === 'catalog' && this.renderCatalogCards()}
            </>
          )}
        </div>

        {this.renderDetailModal()}
        {this.renderLineageModal()}
        {this.renderExportModal()}
        {this.renderImportModal()}
      </div>
    );
  }
}

// 样式定义
const styles = {
  container: {
    padding: '24px',
    backgroundColor: '#f0f2f5',
    minHeight: '100vh',
  },
  header: {
    marginBottom: '24px',
  },
  pageTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#333',
    marginBottom: '16px',
  },
  viewButtons: {
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap',
  },
  viewButton: {
    height: '48px',
    fontSize: '16px',
  },
  viewButtonActive: {
    backgroundColor: '#B8123E',
    borderColor: '#B8123E',
  },
  searchCard: {
    marginBottom: '24px',
  },
  searchContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  searchTypeContainer: {
    display: 'flex',
    alignItems: 'center',
  },
  searchInput: {
    width: '100%',
  },
  actionButtons: {
    display: 'flex',
    gap: '12px',
  },
  actionButton: {
    flex: 1,
  },
  content: {
    minHeight: '400px',
  },
  loading: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    height: '400px',
  },
  cardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  cardsRow: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
  },
  businessCardsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
    gap: '24px',
  },
  ownerCardsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
    gap: '24px',
  },
  card: {
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  cardBody: {
    padding: '24px',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '16px',
  },
  colorBar: {
    width: '4px',
    height: '24px',
    borderRadius: '2px',
    marginRight: '12px',
  },
  cardTitle: {
    fontSize: '18px',
    fontWeight: '600',
    margin: 0,
    flex: 1,
    color: '#333',
  },
  cardIcon: {
    fontSize: '20px',
    color: '#999',
  },
  iconContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
  },
  iconBox: {
    width: '48px',
    height: '48px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    fontSize: '24px',
    color: '#fff',
  },
  cardContent: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardMain: {
    flex: 1,
  },
  fieldCount: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#B8123E',
    marginBottom: '4px',
  },
  fieldLabel: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '8px',
  },
  systemList: {
    fontSize: '12px',
    color: '#999',
  },
  cardPercentage: {
    textAlign: 'right',
  },
  percentageValue: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#666',
  },
  percentageLabel: {
    fontSize: '12px',
    color: '#999',
  },
  statsContainer: {
    display: 'flex',
    gap: '32px',
    marginBottom: '12px',
  },
  statItem: {
    display: 'flex',
    flexDirection: 'column',
  },
  statValue: {
    fontSize: '32px',
    fontWeight: 'bold',
    color: '#B8123E',
  },
  statLabel: {
    fontSize: '14px',
    color: '#666',
  },
  systemSection: {
    marginBottom: '24px',
  },
  systemTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '12px',
    paddingBottom: '8px',
    borderBottom: '2px solid #B8123E',
  },
  systemStats: {
    fontSize: '14px',
    fontWeight: 'normal',
    color: '#666',
    marginLeft: '8px',
  },
  tableSection: {
    marginBottom: '16px',
  },
  tableHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '8px 12px',
    backgroundColor: '#fafafa',
    marginBottom: '8px',
    borderRadius: '4px',
  },
  tableName: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#333',
  },
  resultsCard: {
    marginBottom: '24px',
  },
  resultSection: {
    marginBottom: '24px',
  },
  resultTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#333',
    marginBottom: '12px',
    paddingBottom: '8px',
    borderBottom: '1px solid #e8e8e8',
  },
  modalContent: {
    padding: '16px 0',
  },
  modalLabel: {
    fontSize: '14px',
    color: '#666',
    marginBottom: '12px',
  },
  checkboxGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
};

export default DataDistributionView;
