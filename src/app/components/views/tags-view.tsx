import { Tag, Plus, Search, TrendingUp } from 'lucide-react';

export function TagsView() {
  const tagCategories = [
    {
      name: '客户价值标签',
      count: 25,
      tags: [
        { name: '高价值客户', count: 1256, color: 'bg-red-100 text-red-800' },
        { name: '中价值客户', count: 3421, color: 'bg-orange-100 text-orange-800' },
        { name: '低价值客户', count: 5678, color: 'bg-yellow-100 text-yellow-800' },
        { name: '潜力客户', count: 892, color: 'bg-green-100 text-green-800' },
      ],
    },
    {
      name: '行为特征标签',
      count: 32,
      tags: [
        { name: '活跃用户', count: 4567, color: 'bg-green-100 text-green-800' },
        { name: '沉睡用户', count: 2345, color: 'bg-gray-100 text-gray-800' },
        { name: '流失预警', count: 678, color: 'bg-red-100 text-red-800' },
        { name: '新用户', count: 1234, color: 'bg-blue-100 text-blue-800' },
      ],
    },
    {
      name: '产品偏好标签',
      count: 18,
      tags: [
        { name: '寿险偏好', count: 3456, color: 'bg-purple-100 text-purple-800' },
        { name: '健康险偏好', count: 2789, color: 'bg-pink-100 text-pink-800' },
        { name: '理财偏好', count: 1890, color: 'bg-indigo-100 text-indigo-800' },
        { name: '综合保险', count: 987, color: 'bg-blue-100 text-blue-800' },
      ],
    },
    {
      name: '渠道偏好标签',
      count: 15,
      tags: [
        { name: '线上渠道', count: 5678, color: 'bg-blue-100 text-blue-800' },
        { name: '线下渠道', count: 3456, color: 'bg-green-100 text-green-800' },
        { name: '混合渠道', count: 2345, color: 'bg-purple-100 text-purple-800' },
        { name: '代理人渠道', count: 1234, color: 'bg-orange-100 text-orange-800' },
      ],
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">标签资产</h1>
            <p className="text-gray-600">用户画像和行为标签体系管理</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f33] transition-colors">
            <Plus className="w-5 h-5" />
            新增标签
          </button>
        </div>

        {/* 搜索栏 */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索标签名称..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
              <option value="">所有分类</option>
              <option value="value">客户价值</option>
              <option value="behavior">行为特征</option>
              <option value="product">产品偏好</option>
              <option value="channel">渠道偏好</option>
            </select>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">标签分类</span>
              <Tag className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{tagCategories.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">标签总数</span>
              <Tag className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {tagCategories.reduce((sum, cat) => sum + cat.count, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">覆盖用户</span>
              <TrendingUp className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">11,456</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">标签使用率</span>
              <TrendingUp className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">87%</p>
          </div>
        </div>

        {/* 标签分类列表 */}
        <div className="space-y-6">
          {tagCategories.map((category, index) => (
            <div key={index} className="bg-white rounded-lg shadow">
              <div className="p-6 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#B8123E]/10 rounded-lg flex items-center justify-center">
                      <Tag className="w-5 h-5 text-[#B8123E]" />
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{category.name}</h2>
                      <p className="text-sm text-gray-600">{category.count} 个标签</p>
                    </div>
                  </div>
                  <button className="text-sm text-[#B8123E] hover:underline">管理标签</button>
                </div>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {category.tags.map((tag, tagIndex) => (
                    <div
                      key={tagIndex}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <span className={`px-3 py-1 ${tag.color} rounded-full font-medium`}>
                          {tag.name}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-semibold text-gray-900">{tag.count.toLocaleString()}</p>
                        <p className="text-xs text-gray-500">用户数</p>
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
