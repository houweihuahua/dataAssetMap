import { BarChart3, Plus, Search, TrendingUp, Calendar } from 'lucide-react';

export function MetricsView() {
  const metricsCategories = [
    {
      name: '销售类指标',
      count: 28,
      metrics: [
        { name: '新保件数', value: '1,234', unit: '件', trend: '+12.5%', trendUp: true },
        { name: '保费收入', value: '8,567', unit: '万元', trend: '+8.3%', trendUp: true },
        { name: '转化率', value: '23.4', unit: '%', trend: '-2.1%', trendUp: false },
        { name: '客单价', value: '6,945', unit: '元', trend: '+5.7%', trendUp: true },
      ],
    },
    {
      name: '客户类指标',
      count: 35,
      metrics: [
        { name: '活跃度', value: '67.8', unit: '%', trend: '+3.2%', trendUp: true },
        { name: '留存率', value: '85.6', unit: '%', trend: '+1.8%', trendUp: true },
        { name: '生命周期价值', value: '45,678', unit: '元', trend: '+15.3%', trendUp: true },
        { name: '流失率', value: '4.2', unit: '%', trend: '-0.5%', trendUp: true },
      ],
    },
    {
      name: '产品类指标',
      count: 22,
      metrics: [
        { name: '产品销量', value: '3,456', unit: '件', trend: '+7.8%', trendUp: true },
        { name: '退保率', value: '2.3', unit: '%', trend: '-0.8%', trendUp: true },
        { name: '满意度', value: '92.5', unit: '%', trend: '+2.4%', trendUp: true },
        { name: '复购率', value: '34.7', unit: '%', trend: '+4.1%', trendUp: true },
      ],
    },
    {
      name: '运营类指标',
      count: 18,
      metrics: [
        { name: '响应时间', value: '2.3', unit: '小时', trend: '-15.2%', trendUp: true },
        { name: '处理效率', value: '89.4', unit: '%', trend: '+6.5%', trendUp: true },
        { name: '投诉率', value: '0.8', unit: '%', trend: '-0.3%', trendUp: true },
        { name: '服务评分', value: '4.6', unit: '分', trend: '+0.2', trendUp: true },
      ],
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">指标资产</h1>
            <p className="text-gray-600">业务指标和数据度量体系管理</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors">
              <Calendar className="w-5 h-5" />
              本月
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f33] transition-colors">
              <Plus className="w-5 h-5" />
              新增指标
            </button>
          </div>
        </div>

        {/* 搜索栏 */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索指标名称..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
              <option value="">所有分类</option>
              <option value="sales">销售类</option>
              <option value="customer">客户类</option>
              <option value="product">产品类</option>
              <option value="operation">运营类</option>
            </select>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">指标分类</span>
              <BarChart3 className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{metricsCategories.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">指标总数</span>
              <BarChart3 className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {metricsCategories.reduce((sum, cat) => sum + cat.count, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">活跃指标</span>
              <TrendingUp className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">89</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">更新频率</span>
              <Calendar className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">日更新</p>
          </div>
        </div>

        {/* 指标分类列表 */}
        <div className="space-y-6">
          {metricsCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#B8123E]/10 rounded-lg flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-[#B8123E]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{category.name}</h2>
                      <p className="text-sm text-gray-600">{category.count} 个指标</p>
                    </div>
                  </div>
                  <button className="text-sm text-[#B8123E] hover:underline">管理指标</button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.metrics.map((metric, metricIndex) => (
                    <div
                      key={metricIndex}
                      className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="font-medium text-gray-900">{metric.name}</h3>
                          <div className="flex items-baseline gap-2 mt-2">
                            <span className="text-2xl font-bold text-gray-900">{metric.value}</span>
                            <span className="text-sm text-gray-600">{metric.unit}</span>
                          </div>
                        </div>
                        <span
                          className={`flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${
                            metric.trendUp
                              ? 'bg-green-100 text-green-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {metric.trendUp ? '↑' : '↓'}
                          {metric.trend}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <span>较上期</span>
                        <button className="text-[#B8123E] hover:underline">查看详情</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
