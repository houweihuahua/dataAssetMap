import { HomeView } from '@/app/components/views/home-view';
import { MapView } from '@/app/components/views/map-view';
import { DataDistributionView } from '@/app/components/views/data-distribution-view-new';
import { BasicCatalogView } from '@/app/components/views/basic-catalog-view';
import { BasicAssetsView } from '@/app/components/views/basic-assets-view';
import { TagsView } from '@/app/components/views/tags-view';
import { MetricsView } from '@/app/components/views/metrics-view';
import { DataQualityView } from '@/app/components/views/data-quality-view';
import { DataStandardView } from '@/app/components/views/data-standard-view';
import { DataServiceView } from '@/app/components/views/data-service-view';
import { SystemSettingsView } from '@/app/components/views/system-settings-view';

interface DataMapProps {
  activeSection: string;
  activeView: string;
}

export function DataMap({ activeSection, activeView }: DataMapProps) {
  // 首页
  if (activeSection === 'home') {
    return <HomeView />;
  }

  // 数据资产模块
  if (activeSection === 'data-assets') {
    return (
      <div className="h-full">
        {activeView === 'lineage' && <MapView />}
        {activeView === 'distribution' && <DataDistributionView />}
        {activeView === 'basic-assets' && <BasicAssetsView />}
        {activeView === 'tags' && <TagsView />}
        {activeView === 'metrics' && <MetricsView />}
      </div>
    );
  }

  // 数据质量
  if (activeSection === 'data-quality') {
    return <DataQualityView />;
  }

  // 数据标准
  if (activeSection === 'data-standard') {
    return <DataStandardView />;
  }

  // 数据服务
  if (activeSection === 'data-service') {
    return <DataServiceView />;
  }

  // 系统设置
  if (activeSection === 'system-settings') {
    return <SystemSettingsView />;
  }

  return null;
}