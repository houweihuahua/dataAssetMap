// 数据分布模拟数据

// 安全视角数据
export const securityData = [
  {
    level: '核心数据',
    color: '#B8123E',
    fieldCount: 152,
    percentage: 18,
    position: 'top',
    systems: ['财务系统', '数据仓库'],
  },
  {
    level: '重要数据',
    color: '#FF8C42',
    fieldCount: 280,
    percentage: 33,
    position: 'top',
    systems: ['核心业务系统', '理赔系统'],
  },
  {
    level: '敏感数据',
    color: '#4A90E2',
    fieldCount: 245,
    percentage: 29,
    position: 'bottom',
    systems: ['CRM系统', '保单系统'],
  },
  {
    level: '其它一般数据',
    color: '#52C41A',
    fieldCount: 175,
    percentage: 20,
    position: 'bottom',
    systems: ['渠道管理系统', '营销系统'],
  },
];

// 业务视角数据
export const businessData = [
  {
    category: '客户数据',
    icon: 'user',
    color: '#722ED1',
    fieldCount: 186,
    percentage: 20,
    systems: ['CRM系统'],
  },
  {
    category: '保单数据',
    icon: 'file-text',
    color: '#1890FF',
    fieldCount: 245,
    percentage: 27,
    systems: ['保单系统', '核心业务系统'],
  },
  {
    category: '理赔数据',
    icon: 'transaction',
    color: '#52C41A',
    fieldCount: 198,
    percentage: 22,
    systems: ['理赔系统'],
  },
  {
    category: '渠道数据',
    icon: 'rise',
    color: '#FAAD14',
    fieldCount: 142,
    percentage: 16,
    systems: ['渠道管理系统'],
  },
  {
    category: '财务数据',
    icon: 'dollar',
    color: '#F5222D',
    fieldCount: 154,
    percentage: 15,
    systems: ['财务系统'],
  },
];

// 属主视角数据
export const ownerData = [
  {
    owner: '团险事业部',
    icon: 'bank',
    color: '#597EF7',
    fieldCount: 168,
    tableCount: 28,
    systems: ['团险核心系统', '团险管理系统'],
  },
  {
    owner: '营运部',
    icon: 'setting',
    color: '#FF7A45',
    fieldCount: 245,
    tableCount: 42,
    systems: ['核心业务系统', '保单系统'],
  },
  {
    owner: '客户管理部',
    icon: 'team',
    color: '#9254DE',
    fieldCount: 186,
    tableCount: 35,
    systems: ['CRM系统'],
  },
  {
    owner: '财务部',
    icon: 'account-book',
    color: '#F5222D',
    fieldCount: 154,
    tableCount: 25,
    systems: ['财务系统'],
  },
];

// 数据目录视角数据
export const catalogData = [
  {
    category: '基础数据',
    icon: 'database',
    color: '#1890FF',
    fieldCount: 312,
    tableCount: 45,
    systems: ['CRM系统', '保单系统'],
  },
  {
    category: '主数据',
    icon: 'cluster',
    color: '#52C41A',
    fieldCount: 198,
    tableCount: 28,
    systems: ['核心业务系统'],
  },
  {
    category: '交易数据',
    icon: 'swap',
    color: '#FAAD14',
    fieldCount: 267,
    tableCount: 38,
    systems: ['理赔系统', '财务系统'],
  },
  {
    category: '分析数据',
    icon: 'bar-chart',
    color: '#722ED1',
    fieldCount: 145,
    tableCount: 22,
    systems: ['数据仓库'],
  },
];

// 字段数据库
export const fieldDatabase = [
  { name: 'customer_id', table: 'customer_info', system: 'CRM系统', securityLevel: '核心数据', businessCategory: '客户数据', owner: '客户管理部' },
  { name: 'customer_name', table: 'customer_info', system: 'CRM系统', securityLevel: '敏感数据', businessCategory: '客户数据', owner: '客户管理部' },
  { name: 'phone_number', table: 'customer_contact', system: 'CRM系统', securityLevel: '敏感数据', businessCategory: '客户数据', owner: '客户管理部' },
  { name: 'policy_no', table: 'policy_master', system: '保单系统', securityLevel: '敏感数据', businessCategory: '保单数据', owner: '营运部' },
  { name: 'premium_amount', table: 'policy_detail', system: '核心业务系统', securityLevel: '重要数据', businessCategory: '保单数据', owner: '营运部' },
  { name: 'claim_amount', table: 'claim_record', system: '理赔系统', securityLevel: '重要数据', businessCategory: '理赔数据', owner: '营运部' },
  { name: 'channel_id', table: 'channel_info', system: '渠道管理系统', securityLevel: '其它一般数据', businessCategory: '渠道数据', owner: '营运部' },
  { name: 'transaction_amount', table: 'financial_transaction', system: '财务系统', securityLevel: '核心数据', businessCategory: '财务数据', owner: '财务部' },
  // 指标数据
  { 
    name: 'premium_income', 
    table: '', 
    system: '业务经营指标', 
    securityLevel: '核心数据', 
    businessCategory: '保单数据', 
    owner: '营运部',
    isMetric: true,
    metricTheme: '业务经营',
    metricCategory: '保费收入',
    metricOwner: '营运部',
    metricCnName: '总保费收入',
    businessDefinition: '统计所有有效保单的保费总额',
    calculationFormula: 'SUM(premium_amount) WHERE policy_status = "有效"'
  },
  { 
    name: 'claim_ratio', 
    table: '', 
    system: '监管报告指标', 
    securityLevel: '重要数据', 
    businessCategory: '理赔数据', 
    owner: '营运部',
    isMetric: true,
    metricTheme: '风险管理',
    metricCategory: '赔付率',
    metricOwner: '风险管理部',
    metricCnName: '综合赔付率',
    businessDefinition: '理赔金额与保费收入的比率',
    calculationFormula: 'SUM(claim_amount) / SUM(premium_amount) * 100%'
  },
];

// 标签数据
export const tagDatabase = [
  {
    tagName: '高净值客户',
    category: '客户标签',
    applyCount: 1245,
    systems: ['CRM系统'],
    description: '资产超过500万的客户',
  },
  {
    tagName: '活跃客户',
    category: '客户标签',
    applyCount: 3567,
    systems: ['CRM系统'],
    description: '近3个月有交易记录的客户',
  },
  {
    tagName: '高风险保单',
    category: '保单标签',
    applyCount: 892,
    systems: ['保单系统'],
    description: '赔付率超过80%的保单',
  },
  {
    tagName: '优质渠道',
    category: '渠道标签',
    applyCount: 156,
    systems: ['渠道管理系统'],
    description: '年度业绩排名前20%的渠道',
  },
];

// 详情数据 - 安全视角
export const securityDetailData = {
  '核心数据': {
    systems: [
      {
        system: '财务系统',
        tableCount: 8,
        fieldCount: 52,
        tables: [
          { 
            system: '财务系统', 
            table: 'account_balance', 
            tableCnName: '账户余额表', 
            fields: [
              { name: 'account_id', cnName: '账户ID', classification: '核心数据', displayAttr: '账户标识', dataOwner: '财务部' },
              { name: 'balance', cnName: '余额', classification: '核心数据', displayAttr: '账户余额', dataOwner: '财务部' },
            ]
          },
        ],
      },
      {
        system: '数据仓库',
        tableCount: 5,
        fieldCount: 38,
        tables: [
          { 
            system: '数据仓库', 
            table: 'dw_customer_summary', 
            tableCnName: '客户汇总表', 
            fields: [
              { name: 'total_premium', cnName: '累计保费', classification: '核心数据', displayAttr: '累计保费', dataOwner: '数据管理部' },
            ]
          },
        ],
      },
    ],
  },
  '重要数据': {
    systems: [
      {
        system: '核心业务系统',
        tableCount: 12,
        fieldCount: 145,
        tables: [
          { 
            system: '核心业务系统', 
            table: 'policy_detail', 
            tableCnName: '保单明细表', 
            fields: [
              { name: 'premium_amount', cnName: '保费金额', classification: '重要数据', displayAttr: '保费金额', dataOwner: '营运部' },
              { name: 'coverage_amount', cnName: '保额', classification: '重要数据', displayAttr: '保险金额', dataOwner: '营运部' },
            ]
          },
        ],
      },
    ],
  },
  '敏感数据': {
    systems: [
      {
        system: 'CRM系统',
        tableCount: 6,
        fieldCount: 78,
        tables: [
          { 
            system: 'CRM系统', 
            table: 'customer_info', 
            tableCnName: '客户信息表', 
            fields: [
              { name: 'customer_name', cnName: '客户名称', classification: '敏感数据', displayAttr: '客户名称', dataOwner: '客户管理部' },
              { name: 'id_number', cnName: '身份证号', classification: '敏感数据', displayAttr: '身份证号', dataOwner: '客户管理部' },
              { name: 'phone_number', cnName: '电话号码', classification: '敏感数据', displayAttr: '电话号码', dataOwner: '客户管理部' },
            ]
          },
        ],
      },
    ],
  },
  '其它一般数据': {
    systems: [
      {
        system: '渠道管理系统',
        tableCount: 4,
        fieldCount: 56,
        tables: [
          { 
            system: '渠道管理系统', 
            table: 'channel_info', 
            tableCnName: '渠道信息表', 
            fields: [
              { name: 'channel_name', cnName: '渠道名称', classification: '其它一般数据', displayAttr: '渠道名称', dataOwner: '营运部' },
              { name: 'channel_type', cnName: '渠道类型', classification: '其它一般数据', displayAttr: '渠道类型', dataOwner: '营运部' },
            ]
          },
        ],
      },
    ],
  },
};

// 详情数据 - 业务视角
export const businessDetailData = {
  '客户数据': {
    systems: [
      {
        system: 'CRM系统',
        tableCount: 5,
        fieldCount: 78,
        tables: [
          { 
            system: 'CRM系统', 
            table: 'customer_info', 
            tableCnName: '客户信息表', 
            fields: [
              { name: 'customer_id', cnName: '客户ID', classification: '核心数据', displayAttr: '客户标识', dataOwner: '客户管理部' },
              { name: 'customer_name', cnName: '客户名称', classification: '敏感数据', displayAttr: '客户名称', dataOwner: '客户管理部' },
            ]
          },
        ],
      },
    ],
  },
  '保单数据': {
    systems: [
      {
        system: '保单系统',
        tableCount: 8,
        fieldCount: 125,
        tables: [
          { 
            system: '保单系统', 
            table: 'policy_master', 
            tableCnName: '保单主表', 
            fields: [
              { name: 'policy_no', cnName: '保单号', classification: '敏感数据', displayAttr: '保单号', dataOwner: '营运部' },
            ]
          },
        ],
      },
    ],
  },
};

// 数据血缘图数据
export const lineageGraphData = {
  nodes: [
    { id: '1', type: 'input', position: { x: 50, y: 100 }, data: { label: 'CRM系统\ncustomer_info', system: 'CRM系统', table: 'customer_info' } },
    { id: '2', type: 'default', position: { x: 300, y: 100 }, data: { label: 'ODS层\nods_customer', system: 'ODS层', table: 'ods_customer' } },
    { id: '3', type: 'default', position: { x: 550, y: 50 }, data: { label: 'DWD层\ndwd_customer_info', system: 'DWD层', table: 'dwd_customer_info' } },
    { id: '4', type: 'default', position: { x: 550, y: 150 }, data: { label: 'DWD层\ndwd_customer_profile', system: 'DWD层', table: 'dwd_customer_profile' } },
    { id: '5', type: 'output', position: { x: 800, y: 100 }, data: { label: 'DWS层\ndws_customer_summary', system: 'DWS层', table: 'dws_customer_summary' } },
  ],
  edges: [
    { id: 'e1-2', source: '1', target: '2', animated: true, label: 'ETL' },
    { id: 'e2-3', source: '2', target: '3', animated: true, label: '清洗' },
    { id: 'e2-4', source: '2', target: '4', animated: true, label: '清洗' },
    { id: 'e3-5', source: '3', target: '5', animated: true, label: '汇总' },
    { id: 'e4-5', source: '4', target: '5', animated: true, label: '汇总' },
  ],
};

// 导出选项配置
export const exportOptions = [
  { label: '数据安全分级', value: 'security' },
  { label: '数据资产目录', value: 'catalog' },
  { label: '指标数据资产', value: 'metrics' },
  { label: '标签数据资产', value: 'tags' },
];

// 搜索选项配置
export const searchOptions = [
  { label: '搜表', value: 'table' },
  { label: '搜字段', value: 'field' },
  { label: '搜指标', value: 'metric' },
  { label: '搜标签', value: 'tag' },
];
