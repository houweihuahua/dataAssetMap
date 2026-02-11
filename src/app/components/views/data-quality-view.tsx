import { AlertCircle, CheckCircle, XCircle, TrendingUp } from 'lucide-react';

export function DataQualityView() {
  const qualityMetrics = [
    { name: '完整性', score: 92, status: 'good', issues: 8 },
    { name: '准确性', score: 87, status: 'good', issues: 12 },
    { name: '一致性', score: 78, status: 'warning', issues: 25 },
    { name: '及时性', score: 95, status: 'good', issues: 3 },
  ];

  const qualityIssues = [
    {
      table: 'customer_info',
      issue: '缺失字段',
      severity: 'high',
      count: 156,
      description: '客户信息表中电话字段缺失率较高',
    },
    {
      table: 'sales_order',
      issue: '数据重复',
      severity: 'medium',
      count: 89,
      description: '订单表中存在重复记录',
    },
    {
      table: 'product_master',
      issue: '格式不一致',
      severity: 'low',
      count: 34,
      description: '产品编码格式不统一',
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">数据质量</h1>
        <p className="text-gray-600 mb-8">监控和管理企业数据质量，确保数据准确可靠</p>

        {/* 整体质量得分 */}
        <div className="bg-white rounded-lg shadow p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">整体质量得分</h2>
            <span className="text-xs text-gray-500">更新时间：2024-01-29 10:00</span>
          </div>
          <div className="flex items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-full border-8 border-green-500 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-4xl font-bold text-gray-900">88</p>
                  <p className="text-sm text-gray-600">分</p>
                </div>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-4 gap-4">
              {qualityMetrics.map((metric) => (
                <div key={metric.name} className="text-center">
                  <p className="text-sm text-gray-600 mb-2">{metric.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mb-1">{metric.score}</p>
                  <div className="flex items-center justify-center gap-1">
                    {metric.status === 'good' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <AlertCircle className="w-4 h-4 text-orange-500" />
                    )}
                    <span className="text-xs text-gray-500">{metric.issues} 个问题</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 质量趋势 */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">质量趋势</h2>
          <div className="h-48 flex items-end gap-4">
            {[85, 82, 87, 84, 88, 86, 88].map((value, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-[#B8123E] rounded-t"
                  style={{ height: `${value}%` }}
                />
                <span className="text-xs text-gray-600 mt-2">
                  {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][index]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 质量问题列表 */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900">待处理问题</h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {qualityIssues.map((issue, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg"
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      issue.severity === 'high'
                        ? 'bg-red-100'
                        : issue.severity === 'medium'
                        ? 'bg-orange-100'
                        : 'bg-yellow-100'
                    }`}
                  >
                    {issue.severity === 'high' ? (
                      <XCircle className="w-5 h-5 text-red-600" />
                    ) : (
                      <AlertCircle
                        className={`w-5 h-5 ${
                          issue.severity === 'medium' ? 'text-orange-600' : 'text-yellow-600'
                        }`}
                      />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{issue.issue}</h3>
                        <p className="text-sm text-gray-600">{issue.table}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded text-xs font-medium ${
                          issue.severity === 'high'
                            ? 'bg-red-100 text-red-800'
                            : issue.severity === 'medium'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-yellow-100 text-yellow-800'
                        }`}
                      >
                        {issue.severity === 'high' ? '高' : issue.severity === 'medium' ? '中' : '低'}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">{issue.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">影响记录：{issue.count} 条</span>
                      <button className="text-sm text-[#B8123E] hover:underline">查看详情</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
