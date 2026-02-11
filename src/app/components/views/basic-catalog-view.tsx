import { Database, FileText, Search, Plus } from 'lucide-react';

export function BasicCatalogView() {
  const catalogData = [
    {
      id: 1,
      name: 'customer_info',
      chineseName: '客户基本信息表',
      system: 'CRM系统',
      category: '客户数据',
      fields: 25,
      description: '存储客户的基本信息，包括姓名、性别、年龄、联系方式等',
      updateTime: '2024-01-15',
      owner: '市场营销部',
    },
    {
      id: 2,
      name: 'customer_contact',
      chineseName: '客户联系方式表',
      system: 'CRM系统',
      category: '客户数据',
      fields: 15,
      description: '记录客户的联系方式，包括电话、邮箱、地址等',
      updateTime: '2024-01-20',
      owner: '市场营销部',
    },
    {
      id: 3,
      name: 'product_master',
      chineseName: '产品主数据表',
      system: 'ERP系统',
      category: '产品数据',
      fields: 20,
      description: '产品的主要信息，包括产品编码、名称、类型、价格等',
      updateTime: '2024-01-18',
      owner: '产品部',
    },
    {
      id: 4,
      name: 'sales_order',
      chineseName: '销售订单表',
      system: '营销系统',
      category: '销售数据',
      fields: 28,
      description: '记录销售订单信息，包括订单号、客户、产品、金额等',
      updateTime: '2024-01-22',
      owner: '销售部',
    },
    {
      id: 5,
      name: 'employee',
      chineseName: '员工信息表',
      system: 'ERP系统',
      category: '组织数据',
      fields: 22,
      description: '存储员工的基本信息和职位信息',
      updateTime: '2024-01-10',
      owner: '人力资源部',
    },
  ];

  return (
    <div className="h-full bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">基础数据资产目录</h1>
            <p className="text-gray-600">企业数据资产的统一目录和分类管理</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f33] transition-colors">
            <Plus className="w-5 h-5" />
            新增资产
          </button>
        </div>

        {/* 搜索栏 */}
        <div className="bg-white rounded-lg shadow p-4 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="搜索数据表名称、中文名或描述..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
              <option value="">所有系统</option>
              <option value="crm">CRM系统</option>
              <option value="erp">ERP系统</option>
              <option value="marketing">营销系统</option>
            </select>
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
              <option value="">所有分类</option>
              <option value="customer">客户数据</option>
              <option value="product">产品数据</option>
              <option value="sales">销售数据</option>
              <option value="org">组织数据</option>
            </select>
          </div>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">数据表总数</span>
              <Database className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">{catalogData.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">字段总数</span>
              <FileText className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">
              {catalogData.reduce((sum, item) => sum + item.fields, 0)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">涉及系统</span>
              <Database className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">3</p>
          </div>
          <div className="bg-white rounded-lg shadow p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">数据分类</span>
              <FileText className="w-5 h-5 text-[#B8123E]" />
            </div>
            <p className="text-2xl font-bold text-gray-900 mt-2">4</p>
          </div>
        </div>

        {/* 数据表列表 */}
        <div className="bg-white rounded-lg shadow">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">表名</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">中文名</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">所属系统</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">分类</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">字段数</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">责任人</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">更新时间</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {catalogData.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-mono text-sm text-gray-900">{item.name}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{item.chineseName}</div>
                      <div className="text-xs text-gray-500 mt-1">{item.description}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded">
                        {item.system}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-semibold text-gray-900">{item.fields}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-700">{item.owner}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm text-gray-600">{item.updateTime}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button className="text-sm text-[#B8123E] hover:underline">查看详情</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
