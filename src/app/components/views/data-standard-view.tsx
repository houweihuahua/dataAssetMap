export function DataStandardView() {
  return (
    <div className="h-full bg-gray-50 flex items-center justify-center p-8">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-[#B8123E]/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#B8123E]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
        <h1 className="text-3xl font-semibold text-gray-900 mb-4">数据标准</h1>
        <p className="text-gray-600 mb-8">
          定义和管理企业数据标准规范，确保数据的一致性和可比性
        </p>
        <div className="bg-white rounded-lg shadow p-6 text-left">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">功能建设中</h2>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>数据元标准定义</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>编码规则管理</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>命名规范制定</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#B8123E]">•</span>
              <span>标准符合性检查</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
