import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

const statsData = [
  { label: '总用户数', value: '12,458', change: '+12.5%', icon: Users, color: 'bg-blue-500' },
  { label: '活跃用户', value: '8,932', change: '+8.2%', icon: Activity, color: 'bg-green-500' },
  { label: '总收入', value: '¥2.4M', change: '+15.3%', icon: DollarSign, color: 'bg-[#B8123E]' },
  { label: '增长率', value: '23.6%', change: '+5.1%', icon: TrendingUp, color: 'bg-purple-500' },
];

const barChartData = [
  { name: '一月', value: 4000 },
  { name: '二月', value: 3000 },
  { name: '三月', value: 5000 },
  { name: '四月', value: 4500 },
  { name: '五月', value: 6000 },
  { name: '六月', value: 5500 },
];

const lineChartData = [
  { name: '周一', 用户: 240, 访问: 400 },
  { name: '周二', 用户: 300, 访问: 450 },
  { name: '周三', 用户: 200, 访问: 380 },
  { name: '周四', 用户: 278, 访问: 480 },
  { name: '周五', 用户: 189, 访问: 380 },
  { name: '周六', 用户: 239, 访问: 430 },
  { name: '周日', 用户: 349, 访问: 520 },
];

const pieChartData = [
  { name: '保险产品A', value: 400 },
  { name: '保险产品B', value: 300 },
  { name: '保险产品C', value: 300 },
  { name: '保险产品D', value: 200 },
];

const COLORS = ['#B8123E', '#2563eb', '#10b981', '#f59e0b'];

export function OverviewDashboard() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">数据概览</h1>
        <p className="text-gray-600 mt-2">实时数据分析与监控</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-1">{stat.value}</p>
                  <p className="text-green-600 text-sm mt-2">{stat.change}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bar Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">月度统计</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#B8123E" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Line Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">周活跃趋势</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="用户" stroke="#B8123E" strokeWidth={2} />
              <Line type="monotone" dataKey="访问" stroke="#2563eb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">产品分布</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">最近活动</h3>
          <div className="space-y-4">
            {[
              { title: '新用户注册', time: '5分钟前', color: 'bg-green-500' },
              { title: '保单更新', time: '15分钟前', color: 'bg-blue-500' },
              { title: '系统维护', time: '1小时前', color: 'bg-[#B8123E]' },
              { title: '数据备份完成', time: '2小时前', color: 'bg-purple-500' },
              { title: '报告生成', time: '3小时前', color: 'bg-orange-500' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center">
                <div className={`w-2 h-2 rounded-full ${activity.color} mr-3`}></div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">{activity.title}</p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
