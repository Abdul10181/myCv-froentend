import axios from "axios";
import { SERVER_URL } from "./serviceUrl";

const axiosInstance = axios.create({
  baseURL: SERVER_URL,
});

export const commonAPI = async (method, url, body = null, headers = {}) => {
  return axiosInstance({
    method,
    url,
    data: body,
    headers,
  });
};
