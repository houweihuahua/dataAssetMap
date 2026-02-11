import { Map, FolderOpen, ChevronRight, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  activeSection: string;
  activeMenu: string;
  onMenuChange: (menu: string) => void;
}

// 二级菜单结构
const getMenuItems = (section: string) => {
  if (section === 'data-assets') {
    return [
      {
        id: 'data-map',
        label: '数据地图',
        icon: Map,
        children: [
          { id: 'lineage', label: '数据血缘' },
          { id: 'distribution', label: '数据分布' },
        ],
      },
      {
        id: 'asset-catalog',
        label: '数据目录',
        icon: FolderOpen,
        children: [
          { id: 'basic-assets', label: '基础数据资产' },
          { id: 'metrics', label: '指标数据资产' },
          { id: 'tags', label: '标签数据资产' },
        ],
      },
    ];
  }
  return [];
};

export function Sidebar({ activeSection, activeMenu, onMenuChange }: SidebarProps) {
  const menuItems = getMenuItems(activeSection);
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['data-map', 'asset-catalog']);

  const toggleMenu = (menuId: string) => {
    if (expandedMenus.includes(menuId)) {
      setExpandedMenus(expandedMenus.filter((id) => id !== menuId));
    } else {
      setExpandedMenus([...expandedMenus, menuId]);
    }
  };

  return (
    <div className="w-64 bg-[#EAEAEB] flex flex-col">
      {/* Navigation Menu */}
      <nav className="flex-1 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isExpanded = expandedMenus.includes(item.id);

          return (
            <div key={item.id} className="mb-2">
              {/* 一级菜单 */}
              <button
                onClick={() => toggleMenu(item.id)}
                className="w-full flex items-center justify-between px-6 py-3 text-[#6F7277] hover:bg-gray-300/50 transition-colors"
              >
                <div className="flex items-center">
                  <Icon className="w-5 h-5" />
                  <span className="ml-3 font-medium">{item.label}</span>
                </div>
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>

              {/* 二级菜单 */}
              {isExpanded && item.children && (
                <div className="bg-white/50">
                  {item.children.map((child) => {
                    const isActive = activeMenu === child.id;
                    return (
                      <button
                        key={child.id}
                        onClick={() => onMenuChange(child.id)}
                        className={`w-full flex items-center px-6 py-2.5 pl-14 text-sm transition-colors ${
                          isActive
                            ? 'text-[#B8123E] bg-[#B8123E]/10 border-l-4 border-[#B8123E]'
                            : 'text-[#6F7277] hover:bg-gray-300/30'
                        }`}
                      >
                        {child.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-6 border-t border-gray-300">
        <div className="text-[#6F7277] text-sm">
          <p className="font-medium">友邦保险</p>
          <p className="text-gray-400 text-xs mt-1">数据分析平台</p>
        </div>
      </div>
    </div>
  );
}