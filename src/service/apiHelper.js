import axiosInstance from '../axiosInstance';

// Normalize error
const normalizeError = (error) => {
  return {
    status: error.response?.status || 500,
    message: error.response?.data?.message || error.message,
    data: error.response?.data || null
  };
};

/**
 * Central API helper — supports all REST methods + extensibility
 */
const apiHelper = {
  request: async ({ url, method = 'GET', data = {}, params = {}, config = {} }) => {
    try {
      const response = await axiosInstance({
        url,
        method,
        data,
        params,
        ...config
      });
      return {
        data: response.data,
        status: response.status
      };
    } catch (error) {
      throw normalizeError(error);
    }
  },

  get: (url, params = {}, config = {}) =>
    apiHelper.request({ url, method: 'GET', params, config }),

  post: (url, data = {}, config = {}) =>
    apiHelper.request({ url, method: 'POST', data, config }),

  put: (url, data = {}, config = {}) =>
    apiHelper.request({ url, method: 'PUT', data, config }),

  patch: (url, data = {}, config = {}) =>
    apiHelper.request({ url, method: 'PATCH', data, config }),

  delete: (url, config = {}) =>
    apiHelper.request({ url, method: 'DELETE', config })
};

export default apiHelper;