interface TopNavProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
}

const navItems = [
  { id: 'home', label: '首页' },
  { id: 'data-assets', label: '数据资产' },
  { id: 'data-quality', label: '数据质量' },
  { id: 'data-standard', label: '数据标准' },
  { id: 'data-service', label: '数据服务' },
  { id: 'system-settings', label: '系统设置' },
];

export function TopNav({ activeSection, onSectionChange }: TopNavProps) {
  return (
    <div className="h-16 bg-[#262A34] flex items-center px-8 border-b border-gray-700 shadow-lg">
      {/* Logo区域 */}
      <div className="flex items-center mr-12">
        <div className="w-10 h-10 rounded bg-[#B8123E] flex items-center justify-center">
          <span className="text-white font-bold text-lg">D</span>
        </div>
        <span className="ml-3 text-[#EAEAEB] text-xl font-semibold">数据治理门户</span>
      </div>

      {/* 导航菜单 */}
      <nav className="flex items-center gap-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id)}
            className={`px-6 py-2 text-sm font-medium transition-colors rounded ${
              activeSection === item.id
                ? 'text-white bg-[#B8123E]'
                : 'text-[#EAEAEB] hover:bg-gray-700/50'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </div>
  );
}