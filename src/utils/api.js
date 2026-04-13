// src/utils/api.js
import axios from 'axios';

// 创建axios实例
const api = axios.create({
  baseURL: 'http://127.0.0.1:5000/api',
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' }
});

// 拦截器：统一错误处理
api.interceptors.response.use(
  (response) => response,
  (error) => {
    alert('接口请求失败：' + (error.message || '网络异常'));
    return Promise.reject(error);
  }
);

// 评估接口封装
export const evaluateAPI = {
  createEvaluateTask: (params) => api.post('/evaluate/', params),
  getEvaluateResult: (taskId) => api.get(`/evaluate/${taskId}`)
};

// 发布接口封装
export const publishAPI = {
  createPublishTask: (params) => api.post('/publish/', params),
  getPublishStatus: (taskId) => api.get(`/publish/${taskId}`)
};

// ========== 新增：优化接口（对齐现有封装风格） ==========
export const optimizeAPI = {
  // 创建优化任务（调用DeepSeek）
  createOptimizeTask: (params) => api.post('/optimize/', params),
  // 获取优化任务结果
  getOptimizeResult: (taskId) => api.get(`/optimize/${taskId}`)
};