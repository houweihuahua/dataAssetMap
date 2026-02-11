// 数据源配置文件

/**
 * 数据源模式配置
 * mock: 使用本地模拟数据
 * api: 使用真实API接口
 */
export const DATA_SOURCE_MODE = 'mock'; // 可选值: 'mock' | 'api'

/**
 * API基础URL配置
 */
export const API_CONFIG = {
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  timeout: 30000,
};

/**
 * 数据源切换配置
 */
export const getDataSourceConfig = () => {
  return {
    mode: DATA_SOURCE_MODE,
    useMock: DATA_SOURCE_MODE === 'mock',
    useApi: DATA_SOURCE_MODE === 'api',
  };
};

/**
 * 开发环境配置
 */
export const isDevelopment = process.env.NODE_ENV === 'development';

/**
 * 调试模式
 */
export const DEBUG_MODE = isDevelopment;
