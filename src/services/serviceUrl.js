export const SERVER_URL = "https://mycv-backend-iaqt.onrender.com/api";

export const API_ENDPOINTS = {
  UPLOAD_CSV: "/upload",
  GET_TABLE: (id) => `/dataset/${id}/table`,
  GET_COLUMN_STATS: (id, col) => `/dataset/${id}/column/${col}/stats`,
  GET_COLUMN_HIST: (id, col) => `/dataset/${id}/column/${col}/hist`
};
