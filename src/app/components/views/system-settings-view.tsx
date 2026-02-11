export function SystemSettingsView() {
  return (
    <div className="h-full bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-[#B8123E]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#B8123E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">系统设置</h1>
        <p className="text-gray-600 mb-8">
          管理系统配置、用户权限和其他全局设置
        </p>
        <div className="bg-white rounded-lg shadow p-6 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">功能建设中</h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>用户管理</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>角色权限配置</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>系统参数设置</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>日志审计查询</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
