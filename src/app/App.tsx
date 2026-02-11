import { useState, useEffect } from 'react';
import { Sidebar } from '@/app/components/sidebar';
import { DataMap } from '@/app/components/data-map';
import { TopNav } from '@/app/components/top-nav';

export default function App() {
  const [activeSection, setActiveSection] = useState('data-assets');
  const [activeMenu, setActiveMenu] = useState('lineage');

  // 当切换顶部导航时，设置默认的子菜单
  useEffect(() => {
    if (activeSection === 'data-assets') {
      setActiveMenu('lineage');
    } else if (activeSection === 'home') {
      setActiveMenu('');
    } else {
      // 其他模块暂无子菜单
      setActiveMenu('');
    }
  }, [activeSection]);

  return (
    <div className="flex flex-col h-screen bg-gray-100">
      <TopNav activeSection={activeSection} onSectionChange={setActiveSection} />
      <div className="flex flex-1 overflow-hidden">
        {/* 只在数据资产模块显示侧边栏 */}
        {activeSection === 'data-assets' && (
          <Sidebar 
            activeSection={activeSection} 
            activeMenu={activeMenu} 
            onMenuChange={setActiveMenu} 
          />
        )}
        <main className="flex-1 overflow-auto">
          <DataMap activeSection={activeSection} activeView={activeMenu} />
        </main>
      </div>
    </div>
  );
}