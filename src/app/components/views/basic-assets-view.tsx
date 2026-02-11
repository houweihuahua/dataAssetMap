import { Database, FileText, Tag, Shield } from 'lucide-react';

export function BasicAssetsView() {
  const basicAssets = [
    {
      category: '数据资产目录',
      description: '企业数据资产的统一目录和分类管理',
      icon: Database,
      items: [
        { name: '客户数据资产', count: 3, description: '客户相关的主数据信息' },
        { name: '产品数据资产', count: 2, description: '产品和服务的主数据' },
        { name: '组织数据资产', count: 2, description: '企业组织结构相关数据' },
        { name: '渠道数据资产', count: 1, description: '销售和服务渠道数据' },
      ],
    },
    {
      category: '数据字典',
      description: '标准化的数据元素定义和术语规范',
      icon: FileText,
      items: [
        { name: '客户主题域', count: 45, description: '客户相关字段定义' },
        { name: '产品主题域', count: 32, description: '产品相关字段定义' },
        { name: '保单主题域', count: 58, description: '保单相关字段定义' },
        { name: '理赔主题域', count: 42, description: '理赔相关字段定义' },
      ],
    },
    {
      category: '安全分类分级',
      description: '数据安全等级划分和访问控制策略',
      icon: Shield,
      items: [
        { name: '公开数据', count: 25, description: '可公开访问的数据资产', level: '公开' },
        { name: '内部数据', count: 80, description: '仅限内部使用的数据', level: '内部' },
        { name: '敏感数据', count: 45, description: '需要权限控制的敏感数据', level: '敏感' },
        { name: '机密数据', count: 27, description: '高度机密的数据资产', level: '机密' },
      ],
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-semibold text-gray-900 mb-2">基础数据资产</h1>
        <p className="text-gray-600 mb-8">管理企业核心主数据资产，包括数据目录、数据字典和安全分类</p>

        {/* 统计概览 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">资产目录</h3>
              <Database className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">{basicAssets[0].items.length}</p>
            <p className="text-xs text-gray-500 mt-1">数据资产分类</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">字典条目</h3>
              <FileText className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {basicAssets[1].items.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">数据字段定义</p>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-medium text-gray-600">安全分级</h3>
              <Shield className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-3xl font-bold text-gray-900">
              {basicAssets[2].items.reduce((sum, item) => sum + item.count, 0)}
            </p>
            <p className="text-xs text-gray-500 mt-1">分级管理数据</p>
          </div>
        </div>

        {/* 资产列表 */}
        <div className="space-y-6">
          {basicAssets.map((asset, index) => {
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
                          {item.level && (
                            <span
                              className={`px-2 py-1 text-xs rounded ${
                                item.level === '公开'
                                  ? 'bg-green-100 text-green-800'
                                  : item.level === '内部'
                                  ? 'bg-blue-100 text-blue-800'
                                  : item.level === '敏感'
                                  ? 'bg-orange-100 text-orange-800'
                                  : 'bg-red-100 text-red-800'
                              }`}
                            >
                              {item.level}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#B8123E]">
                            {item.count} {index === 0 ? '表' : index === 1 ? '字段' : '项'}
                          </span>
                          <button className="text-sm text-[#B8123E] hover:underline">
                            查看详情
                          </button>
                        </div>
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