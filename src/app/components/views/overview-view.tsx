import { Database, FileText, TrendingUp, Package } from 'lucide-react';

export function OverviewView() {
  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">数据资产总体情况</h1>
        <p className="text-gray-600 mb-8">全面了解企业数据资产的整体情况和分布</p>

        {/* 统计卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-[#B8123E]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">总系统数</h3>
              <Database className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">6</p>
            <p className="text-xs text-gray-500 mt-2">涵盖核心业务系统</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">表数量</h3>
              <FileText className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">13</p>
            <p className="text-xs text-gray-500 mt-2">分布在各系统中</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-green-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">字段数量</h3>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">177</p>
            <p className="text-xs text-gray-500 mt-2">数据字段总数</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6 border-l-4 border-purple-500">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">流转关系数</h3>
              <Package className="w-5 h-5 text-purple-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">6</p>
            <p className="text-xs text-gray-500 mt-2">系统间数据流转</p>
          </div>
        </div>

        {/* 资产分类 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">基础数据资产</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">客户基础信息</span>
                <span className="text-[#B8123E] font-semibold">3 表</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">产品信息</span>
                <span className="text-[#B8123E] font-semibold">2 表</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">组织架构</span>
                <span className="text-[#B8123E] font-semibold">2 表</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">应用数据资产</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">销售业务数据</span>
                <span className="text-[#B8123E] font-semibold">2 表</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">财务报表数据</span>
                <span className="text-[#B8123E] font-semibold">2 表</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
                <span className="text-gray-700">分析决策数据</span>
                <span className="text-[#B8123E] font-semibold">2 表</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
