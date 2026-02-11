import { Database, FileText, BarChart3, Tag } from 'lucide-react';

export function AppAssetsView() {
  const appAssets = [
    {
      category: '标签数据资产',
      description: '用户画像和行为标签体系',
      icon: Tag,
      items: [
        { name: '客户价值标签', count: 25, description: '基于客户价值的分层标签', tags: ['高价值', '中价值', '潜力客户'] },
        { name: '行为特征标签', count: 32, description: '客户行为分析标签', tags: ['活跃用户', '沉睡用户', '流失预警'] },
        { name: '产品偏好标签', count: 18, description: '产品购买偏好标签', tags: ['寿险', '健康险', '理财'] },
        { name: '渠道偏好标签', count: 15, description: '客户渠道使用习惯', tags: ['线上', '线下', '混合'] },
      ],
    },
    {
      category: '指标数据资产',
      description: '业务指标和数据度量体系',
      icon: BarChart3,
      items: [
        { name: '销售类指标', count: 28, description: '销售业绩相关指标', metrics: ['新保件数', '保费收入', '转化率'] },
        { name: '客户类指标', count: 35, description: '客户运营指标', metrics: ['活跃度', '留存率', '生命周期价值'] },
        { name: '产品类指标', count: 22, description: '产品表现指标', metrics: ['产品销量', '退保率', '满意度'] },
        { name: '运营类指标', count: 18, description: '运营效率指标', metrics: ['响应时间', '处理效率', '投诉率'] },
      ],
    },
    {
      category: '报表数据资产',
      description: '标准化报表和分析模板',
      icon: FileText,
      items: [
        { name: '经营分析报表', count: 12, description: '公司整体经营分析', reports: ['月度经营报告', '季度分析', '年度总结'] },
        { name: '销售业绩报表', count: 15, description: '销售团队业绩报表', reports: ['个人业绩', '团队排名', '目标达成'] },
        { name: '客户分析报表', count: 10, description: '客户洞察分析报表', reports: ['客户画像', '流失分析', '价值分析'] },
        { name: '财务管理报表', count: 8, description: '财务数据统计报表', reports: ['收入报表', '成本分析', '利润报告'] },
      ],
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">应用数据资产</h1>
        <p className="text-gray-600 mb-8">管理业务应用产生的标签、指标和报表等数据资产</p>

        {/* 统计概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">标签类别</h3>
              <Tag className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {appAssets[0].items.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">标签总数</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">业务指标</h3>
              <BarChart3 className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {appAssets[1].items.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">指标总数</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">数据报表</h3>
              <FileText className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {appAssets[2].items.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">报表总数</p>
          </div>
        </div>

        {/* 资产列表 */}
        <div className="space-y-6">
          {appAssets.map((asset, index) => {
            const Icon = asset.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#B8123E]/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#B8123E]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{asset.category}</h2>
                      <p className="text-sm text-gray-600 mt-1">{asset.description}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {asset.items.map((item, itemIndex) => (
                      <div
                        key={itemIndex}
                        className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-gray-900">{item.name}</h3>
                          <span className="text-sm font-semibold text-[#B8123E]">
                            {item.count}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                        
                        {/* 显示标签/指标/报表示例 */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {item.tags?.map((tag, tagIndex) => (
                            <span
                              key={tagIndex}
                              className="px-2 py-1 text-xs bg-[#B8123E]/10 text-[#B8123E] rounded"
                            >
                              {tag}
                            </span>
                          ))}
                          {item.metrics?.map((metric, metricIndex) => (
                            <span
                              key={metricIndex}
                              className="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded"
                            >
                              {metric}
                            </span>
                          ))}
                          {item.reports?.map((report, reportIndex) => (
                            <span
                              key={reportIndex}
                              className="px-2 py-1 text-xs bg-green-100 text-green-800 rounded"
                            >
                              {report}
                            </span>
                          ))}
                        </div>

                        <button className="text-sm text-[#B8123E] hover:underline">
                          查看详情
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}