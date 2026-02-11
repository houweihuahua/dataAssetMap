import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Calendar } from 'lucide-react';

const monthlyData = [
  { month: '1月', 销售额: 12000, 用户增长: 320, 保单数: 450 },
  { month: '2月', 销售额: 15000, 用户增长: 380, 保单数: 520 },
  { month: '3月', 销售额: 18000, 用户增长: 420, 保单数: 610 },
  { month: '4月', 销售额: 16500, 用户增长: 390, 保单数: 580 },
  { month: '5月', 销售额: 21000, 用户增长: 480, 保单数: 720 },
  { month: '6月', 销售额: 24000, 用户增长: 530, 保单数: 810 },
  { month: '7月', 销售额: 22500, 用户增长: 510, 保单数: 760 },
  { month: '8月', 销售额: 26000, 用户增长: 580, 保单数: 890 },
  { month: '9月', 销售额: 28500, 用户增长: 620, 保单数: 950 },
  { month: '10月', 销售额: 31000, 用户增长: 680, 保单数: 1020 },
  { month: '11月', 销售额: 34000, 用户增长: 720, 保单数: 1150 },
  { month: '12月', 销售额: 38000, 用户增长: 790, 保单数: 1280 },
];

const quarterlyData = [
  { quarter: 'Q1', value: 45000, growth: 12.5 },
  { quarter: 'Q2', value: 61500, growth: 18.2 },
  { quarter: 'Q3', value: 77000, growth: 22.8 },
  { quarter: 'Q4', value: 103000, growth: 28.5 },
];

export function TrendsView() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">趋势分析</h1>
          <p className="text-gray-600 mt-2">业务增长与市场趋势</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors">
          <Calendar className="w-4 h-4" />
          选择时间段
        </button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { label: '年度增长率', value: '28.5%', change: '+5.2%' },
          { label: '月均收入', value: '¥24.5K', change: '+12.8%' },
          { label: '客户留存率', value: '92.3%', change: '+2.1%' },
          { label: '市场份额', value: '18.7%', change: '+3.4%' },
        ].map((metric, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <p className="text-gray-600 text-sm">{metric.label}</p>
            <p className="text-2xl font-bold text-gray-800 mt-2">{metric.value}</p>
            <p className="text-green-600 text-sm mt-1">{metric.change}</p>
          </div>
        ))}
      </div>

      {/* Main Chart */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">年度业绩趋势</h3>
        <ResponsiveContainer width="100%" height={400}>
          <AreaChart data={monthlyData}>
            <defs>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#B8123E" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#B8123E" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area
              type="monotone"
              dataKey="销售额"
              stroke="#B8123E"
              fillOpacity={1}
              fill="url(#colorSales)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Growth */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">用户增长趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="用户增长" stroke="#B8123E" strokeWidth={2} />
              <Line type="monotone" dataKey="保单数" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Quarterly Performance */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">季度表现</h3>
          <div className="space-y-4">
            {quarterlyData.map((quarter, index) => (
              <div key={index} className="border-l-4 border-[#B8123E] pl-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-800">{quarter.quarter}</span>
                  <span className="text-[#B8123E] font-semibold">¥{quarter.value.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="w-full bg-gray-200 rounded-full h-2 mr-4">
                    <div
                      className="bg-[#B8123E] h-2 rounded-full transition-all"
                      style={{ width: `${(quarter.value / 103000) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-green-600 text-sm whitespace-nowrap">+{quarter.growth}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
