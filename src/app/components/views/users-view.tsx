import { Search, UserPlus, Mail, Phone } from 'lucide-react';

const users = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', phone: '138****1234', policies: 3, status: '活跃' },
  { id: 2, name: '李四', email: 'lisi@example.com', phone: '139****5678', policies: 2, status: '活跃' },
  { id: 3, name: '王五', email: 'wangwu@example.com', phone: '136****9012', policies: 5, status: '活跃' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', phone: '137****3456', policies: 1, status: '待激活' },
  { id: 5, name: '钱七', email: 'qianqi@example.com', phone: '135****7890', policies: 4, status: '活跃' },
  { id: 6, name: '孙八', email: 'sunba@example.com', phone: '134****2345', policies: 2, status: '活跃' },
  { id: 7, name: '周九', email: 'zhoujiu@example.com', phone: '133****6789', policies: 3, status: '暂停' },
  { id: 8, name: '吴十', email: 'wushi@example.com', phone: '132****0123', policies: 6, status: '活跃' },
];

export function UsersView() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">用户管理</h1>
          <p className="text-gray-600 mt-2">客户信息与保单管理</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors">
          <UserPlus className="w-4 h-4" />
          添加用户
        </button>
      </div>

      {/* Search and Filter */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="搜索用户姓名、邮箱或电话..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
            <option>所有状态</option>
            <option>活跃</option>
            <option>待激活</option>
            <option>暂停</option>
          </select>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">总用户数</p>
          <p className="text-2xl font-bold text-gray-800 mt-2">12,458</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">活跃用户</p>
          <p className="text-2xl font-bold text-[#B8123E] mt-2">8,932</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">本月新增</p>
          <p className="text-2xl font-bold text-green-600 mt-2">+428</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600 text-sm">保单总数</p>
          <p className="text-2xl font-bold text-blue-600 mt-2">32,145</p>
        </div>
      </div>

      {/* User Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">用户</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">联系方式</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">保单数量</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">状态</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">操作</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-[#B8123E] flex items-center justify-center text-white font-semibold">
                        {user.name.charAt(0)}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{user.name}</div>
                        <div className="text-sm text-gray-500">ID: {user.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm text-gray-500 mb-1">
                      <Mail className="w-4 h-4 mr-2" />
                      {user.email}
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Phone className="w-4 h-4 mr-2" />
                      {user.phone}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-gray-900">{user.policies} 份</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        user.status === '活跃'
                          ? 'bg-green-100 text-green-800'
                          : user.status === '待激活'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-[#B8123E] hover:text-[#9a0f32] font-medium">查看详情</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-3 flex items-center justify-between border-t">
          <div className="text-sm text-gray-700">
            显示 <span className="font-medium">1</span> 到 <span className="font-medium">8</span>，
            共 <span className="font-medium">12,458</span> 条记录
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">上一页</button>
            <button className="px-3 py-1 bg-[#B8123E] text-white rounded text-sm">1</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">2</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">3</button>
            <button className="px-3 py-1 border border-gray-300 rounded text-sm hover:bg-gray-100">下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
}
