import { User, Bell, Lock, Globe, Palette, Shield } from 'lucide-react';

export function SettingsView() {
  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">系统设置</h1>
        <p className="text-gray-600 mt-2">配置和管理系统参数</p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Profile Settings */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex items-center">
            <User className="w-6 h-6 text-[#B8123E] mr-3" />
            <h3 className="text-lg font-semibold text-gray-800">个人信息</h3>
          </div>
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">用户名</label>
                <input
                  type="text"
                  defaultValue="管理员"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">邮箱</label>
                <input
                  type="email"
                  defaultValue="admin@aia.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">部门</label>
              <input
                type="text"
                defaultValue="数据分析部"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex items-center">
            <Bell className="w-6 h-6 text-[#B8123E] mr-3" />
            <h3 className="text-lg font-semibold text-gray-800">通知设置</h3>
          </div>
          <div className="p-6 space-y-4">
            {[
              { label: '邮件通知', description: '接收重要系统邮件' },
              { label: '桌面通知', description: '显示桌面弹窗提醒' },
              { label: '报告提醒', description: '定期报告生成提醒' },
              { label: '系统更新', description: '系统维护和更新通知' },
            ].map((setting, index) => (
              <div key={index} className="flex items-center justify-between py-2">
                <div>
                  <p className="font-medium text-gray-800">{setting.label}</p>
                  <p className="text-sm text-gray-600">{setting.description}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#B8123E]/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#B8123E]"></div>
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex items-center">
            <Lock className="w-6 h-6 text-[#B8123E] mr-3" />
            <h3 className="text-lg font-semibold text-gray-800">安全设置</h3>
          </div>
          <div className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">当前密码</label>
              <input
                type="password"
                placeholder="输入当前密码"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">新密码</label>
              <input
                type="password"
                placeholder="输入新密码"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">确认密码</label>
              <input
                type="password"
                placeholder="再次输入新密码"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]"
              />
            </div>
            <button className="px-4 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors">
              更新密码
            </button>
          </div>
        </div>

        {/* Language & Theme */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b flex items-center">
              <Globe className="w-6 h-6 text-[#B8123E] mr-3" />
              <h3 className="text-lg font-semibold text-gray-800">语言设置</h3>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择语言</label>
              <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#B8123E]">
                <option>简体中文</option>
                <option>English</option>
                <option>繁體中文</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b flex items-center">
              <Palette className="w-6 h-6 text-[#B8123E] mr-3" />
              <h3 className="text-lg font-semibold text-gray-800">主题设置</h3>
            </div>
            <div className="p-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">选择主题</label>
              <div className="grid grid-cols-2 gap-3">
                <div className="border-2 border-[#B8123E] rounded-lg p-3 cursor-pointer">
                  <div className="w-full h-12 bg-gradient-to-r from-[#B8123E] to-[#9a0f32] rounded mb-2"></div>
                  <p className="text-sm text-center font-medium">友邦红</p>
                </div>
                <div className="border-2 border-gray-300 rounded-lg p-3 cursor-pointer hover:border-gray-400">
                  <div className="w-full h-12 bg-gradient-to-r from-blue-500 to-blue-700 rounded mb-2"></div>
                  <p className="text-sm text-center">经典蓝</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* System Info */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b flex items-center">
            <Shield className="w-6 h-6 text-[#B8123E] mr-3" />
            <h3 className="text-lg font-semibold text-gray-800">系统信息</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600">系统版本</p>
              <p className="font-medium text-gray-800">v2.5.1</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">最后更新</p>
              <p className="font-medium text-gray-800">2026-01-20</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">许可证</p>
              <p className="font-medium text-gray-800">企业版</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">技术支持</p>
              <p className="font-medium text-gray-800">support@aia.com</p>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-3">
          <button className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            取消
          </button>
          <button className="px-6 py-2 bg-[#B8123E] text-white rounded-lg hover:bg-[#9a0f32] transition-colors">
            保存设置
          </button>
        </div>
      </div>
    </div>
  );
}
