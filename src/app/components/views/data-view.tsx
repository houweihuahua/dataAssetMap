import { Download, Upload, Database, FileText, Table, ArrowRightLeft } from 'lucide-react';

const dataStats = [
  { label: '系统总数', value: '12', icon: Database },
  { label: '流转关系', value: '48', icon: ArrowRightLeft },
  { label: '数据表总数', value: '356', icon: Table },
  { label: '今日同步', value: '1,234', icon: Upload },
];

const systemData = [
  { name: 'CRM系统', tables: 45, flows: 12, status: '正常', health: 95 },
  { name: '数据仓库', tables: 156, flows: 28, status: '正常', health: 92 },
  { name: 'ERP系统', tables: 38, flows: 8, status: '正常', health: 88 },
  { name: 'BI系统', tables: 67, flows: 15, status: '告警', health: 65 },
  { name: '营销系统', tables: 28, flows: 6, status: '正常', health: 90 },
  { name: '报表系统', tables: 22, flows: 4, status: '正常', health: 94 },
];

const recentFlows = [
  { from: 'CRM系统', to: '数据仓库', tables: 5, time: '2小时前', status: '成功' },
  { from: 'ERP系统', to: '数据仓库', tables: 8, time: '5小时前', status: '成功' },
  { from: '数据仓库', to: 'BI系统', tables: 12, time: '1天前', status: '成功' },
  { from: 'CRM系统', to: '营销系统', tables: 3, time: '1天前', status: '失败' },
  { from: '营销系统', to: '数据仓库', tables: 4, time: '2天前', status: '成功' },
];

export function DataView() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">数据中心</h1>
          <p className="text-gray-600 mt-2">系统数据概览与监控</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <Database className="w-4 h-4" />
            系统管理
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors">
            <Download className="w-4 h-4" />
            导出报告
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {dataStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800 mt-2">{stat.value}</p>
                </div>
                <div className="bg-[#B8123E] p-3 rounded-lg">
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* System Status */}
      <div className="bg-white rounded-lg shadow mb-8">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-800">系统健康状况</h3>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {systemData.map((system, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <Database className="w-8 h-8 text-[#B8123E]" />
                    <div>
                      <p className="font-semibold text-gray-800">{system.name}</p>
                      <p className="text-sm text-gray-600">{system.tables} 个表 · {system.flows} 个流转关系</p>
                    </div>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      system.status === '正常'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}
                  >
                    {system.status}
                  </span>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-600">系统健康度</span>
                    <span className="text-sm font-semibold text-gray-800">{system.health}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${
                        system.health > 90 ? 'bg-green-500' : system.health > 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${system.health}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Data Flows */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h3 className="text-lg font-semibold text-gray-800">最近数据流转记录</h3>
        </div>
        <div className="divide-y">
          {recentFlows.map((flow, index) => (
            <div key={index} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center flex-1 gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#B8123E] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-[#B8123E]" />
                    </div>
                    <span className="font-medium text-gray-800">{flow.from}</span>
                  </div>
                  <ArrowRightLeft className="w-5 h-5 text-gray-400" />
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#B8123E] bg-opacity-10 rounded-lg flex items-center justify-center">
                      <Database className="w-5 h-5 text-[#B8123E]" />
                    </div>
                    <span className="font-medium text-gray-800">{flow.to}</span>
                  </div>
                  <div className="ml-4">
                    <span className="text-sm text-gray-600">{flow.tables} 个表 · {flow.time}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
                    flow.status === '成功'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}
                >
                  {flow.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}