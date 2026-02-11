// 数据分布服务层 - 统一数据获取逻辑
import { getDataSourceConfig } from '../config/dataSourceConfig';
import * as mockData from '../mockData/dataDistributionMock';
import * as api from '../api/dataDistributionApi';

const config = getDataSourceConfig();

/**
 * 获取安全视角数据
 */
export const fetchSecurityDistribution = async () => {
  if (config.useMock) {
    return Promise.resolve({ data: mockData.securityData });
  }
  return api.getSecurityDistribution();
};

/**
 * 获取业务视角数据
 */
export const fetchBusinessDistribution = async () => {
  if (config.useMock) {
    return Promise.resolve({ data: mockData.businessData });
  }
  return api.getBusinessDistribution();
};

/**
 * 获取属主视角数据
 */
export const fetchOwnerDistribution = async () => {
  if (config.useMock) {
    return Promise.resolve({ data: mockData.ownerData });
  }
  return api.getOwnerDistribution();
};

/**
 * 获取数据目录视角数据
 */
export const fetchCatalogDistribution = async () => {
  if (config.useMock) {
    return Promise.resolve({ data: mockData.catalogData });
  }
  return api.getCatalogDistribution();
};

/**
 * 获取详细数据
 */
export const fetchDetailData = async (view, category) => {
  if (config.useMock) {
    let detailData = {};
    switch (view) {
      case 'security':
        detailData = mockData.securityDetailData[category] || { systems: [] };
        break;
      case 'business':
        detailData = mockData.businessDetailData[category] || { systems: [] };
        break;
      default:
        detailData = { systems: [] };
    }
    return Promise.resolve({ data: detailData });
  }
  return api.getDetailData(view, category);
};

/**
 * 全局搜索
 */
export const performGlobalSearch = async (keyword, searchTypes) => {
  if (config.useMock) {
    const results = {
      tables: [],
      fields: [],
      metrics: [],
      tags: [],
    };

    if (searchTypes.includes('table') || searchTypes.includes('field')) {
      const filtered = mockData.fieldDatabase.filter(item => 
        item.name.toLowerCase().includes(keyword.toLowerCase()) ||
        item.table.toLowerCase().includes(keyword.toLowerCase())
      );
      
      if (searchTypes.includes('field')) {
        results.fields = filtered.filter(item => !item.isMetric);
      }
      if (searchTypes.includes('table')) {
        const uniqueTables = [...new Set(filtered.map(item => item.table))];
        results.tables = uniqueTables.map(table => {
          const item = filtered.find(f => f.table === table);
          return {
            table,
            system: item.system,
            fieldCount: filtered.filter(f => f.table === table).length,
          };
        });
      }
    }

    if (searchTypes.includes('metric')) {
      results.metrics = mockData.fieldDatabase.filter(item => 
        item.isMetric &&
        (item.name.toLowerCase().includes(keyword.toLowerCase()) ||
         item.metricCnName.toLowerCase().includes(keyword.toLowerCase()))
      );
    }

    if (searchTypes.includes('tag')) {
      results.tags = mockData.tagDatabase.filter(item =>
        item.tagName.toLowerCase().includes(keyword.toLowerCase())
      );
    }

    return Promise.resolve({ data: results });
  }
  return api.globalSearch(keyword, searchTypes);
};

/**
 * 获取数据血缘图
 */
export const fetchLineageGraph = async (table, field) => {
  if (config.useMock) {
    return Promise.resolve({ data: mockData.lineageGraphData });
  }
  return api.getLineageGraph(table, field);
};

/**
 * 获取标签详情
 */
export const fetchTagDetails = async (category) => {
  if (config.useMock) {
    const tags = mockData.tagDatabase.filter(tag => 
      !category || tag.category === category
    );
    return Promise.resolve({ data: tags });
  }
  return api.getTagDetails(category);
};

/**
 * 导出数据
 */
export const performExport = async (exportTypes) => {
  if (config.useMock) {
    // 模拟导出，生成JSON文件
    const exportData = {};
    exportTypes.forEach(type => {
      switch (type) {
        case 'security':
          exportData.security = mockData.securityData;
          break;
        case 'catalog':
          exportData.catalog = mockData.catalogData;
          break;
        case 'metrics':
          exportData.metrics = mockData.fieldDatabase.filter(item => item.isMetric);
          break;
        case 'tags':
          exportData.tags = mockData.tagDatabase;
          break;
        default:
          break;
      }
    });
    
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    return Promise.resolve({ data: blob });
  }
  return api.exportData(exportTypes);
};

/**
 * 导入数据
 */
export const performImport = async (formData) => {
  if (config.useMock) {
    // 模拟导入成功
    return Promise.resolve({ 
      data: { 
        success: true, 
        message: '导入成功（模拟）' 
      } 
    });
  }
  return api.importData(formData);
};
