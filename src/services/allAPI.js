import { commonAPI } from "./commonAPI";
import { API_ENDPOINTS } from "./serviceUrl";

// Upload CSV
export const uploadCSVAPI = async (file) => {
  const formData = new FormData();
  formData.append("file", file);

  return commonAPI(
    "POST",
    API_ENDPOINTS.UPLOAD_CSV,
    formData,
    { "Content-Type": "multipart/form-data" }
  );
};

// Get table data
export const getTableAPI = async (datasetId) => {
  return commonAPI("GET", API_ENDPOINTS.GET_TABLE(datasetId));
};

// Get column stats
export const getColumnStatsAPI = async (datasetId, column) => {
  return commonAPI(
    "GET",
    API_ENDPOINTS.GET_COLUMN_STATS(datasetId, column)
  );
};

// Get column histogram
export const getColumnHistAPI = async (datasetId, column) => {
  return commonAPI(
    "GET",
    API_ENDPOINTS.GET_COLUMN_HIST(datasetId, column)
  );
};
