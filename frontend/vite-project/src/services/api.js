// src/services/api.js
// Demo stub (frontend-only). Replace with axios instance when backend is ready.
const api = {
  get: async (_url) => {
    return Promise.reject(new Error(`No backend in demo (GET ${String(_url)}).`));
  },
  post: async (_url, _payload) => {
    const payloadSummary = (() => {
      try { return typeof _payload === 'object' ? JSON.stringify(_payload).slice(0, 200) : String(_payload); } catch { return String(_payload); }
    })();
    return Promise.reject(new Error(`No backend in demo (POST ${String(_url)}). payload:${payloadSummary}`));
  },
};

export default api;
