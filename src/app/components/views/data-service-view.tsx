export function DataServiceView() {
  return (
    <div className="h-full bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-[#B8123E]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#B8123E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
          </svg>
        </div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">数据服务</h1>
        <p className="text-gray-600 mb-8">
          提供统一的数据服务接口，支持数据查询、订阅和共享
        </p>
        <div className="bg-white rounded-lg shadow p-6 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">功能建设中</h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>数据API管理</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>数据订阅服务</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>数据共享申请</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>服务使用统计</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
