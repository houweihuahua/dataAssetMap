// 数据分布API接口定义
import axios from 'axios';

const API_BASE_URL = '/api/data-distribution';

/**
 * 获取安全视角数据分布
 */
export const getSecurityDistribution = () => {
  return axios.get(`${API_BASE_URL}/security`);
};

/**
 * 获取业务视角数据分布
 */
export const getBusinessDistribution = () => {
  return axios.get(`${API_BASE_URL}/business`);
};

/**
 * 获取属主视角数据分布
 */
export const getOwnerDistribution = () => {
  return axios.get(`${API_BASE_URL}/owner`);
};

/**
 * 获取数据目录视角数据分布
 */
export const getCatalogDistribution = () => {
  return axios.get(`${API_BASE_URL}/catalog`);
};

/**
 * 获取详细数据
 * @param {string} view - 视角类型: security/business/owner/catalog
 * @param {string} category - 分类名称
 */
export const getDetailData = (view, category) => {
  return axios.get(`${API_BASE_URL}/detail`, {
    params: { view, category }
  });
};

/**
 * 全局搜索
 * @param {string} keyword - 搜索关键词
 * @param {Array} searchTypes - 搜索类型: ['table', 'field', 'metric', 'tag']
 */
export const globalSearch = (keyword, searchTypes) => {
  return axios.post(`${API_BASE_URL}/search`, {
    keyword,
    searchTypes
  });
};

/**
 * 获取数据血缘图
 * @param {string} table - 表名
 * @param {string} field - 字段名（可选）
 */
export const getLineageGraph = (table, field) => {
  return axios.get(`${API_BASE_URL}/lineage`, {
    params: { table, field }
  });
};

/**
 * 获取标签详情
 * @param {string} category - 标签分类
 */
export const getTagDetails = (category) => {
  return axios.get(`${API_BASE_URL}/tags`, {
    params: { category }
  });
};

/**
 * 导出数据
 * @param {Array} exportTypes - 导出类型: ['security', 'catalog', 'metrics', 'tags']
 */
export const exportData = (exportTypes) => {
  return axios.post(`${API_BASE_URL}/export`, {
    exportTypes
  }, {
    responseType: 'blob'
  });
};

/**
 * 导入数据
 * @param {FormData} formData - 包含上传文件的FormData
 */
export const importData = (formData) => {
  return axios.post(`${API_BASE_URL}/import`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
