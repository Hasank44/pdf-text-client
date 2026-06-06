import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "",
  timeout: 1000 * 60 * 5,
});

const normalizeError = (error) => {
  if (axios.isCancel(error)) {
    return {
      message: "Request cancelled",
      code: "CANCELLED",
    };
  };
  if (error.code === "ECONNABORTED") {
    return {
      message: "Request timeout",
      code: "TIMEOUT",
    };
  };
  if (!error.response) {
    return {
      message: "Network error",
      code: "NETWORK_ERROR",
    };
  };
  return {
    message:error.response.data?.message || "Something went wrong",
    code: error.response.data?.code || "SERVER_ERROR",
  };
};

export const extractPdf = async ({ file, mode, signal, onProgress }) => {
  try {
    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("mode", mode);
    const response = await api.post("/pdf/extract", formData, {
      signal,
      headers: {
        "Content-Type":
          "multipart/form-data",
      },
      onUploadProgress: onProgress,
    });
    console.log(response);
    return response.data;
  } catch (error) {
    throw normalizeError(error);
  }
};

export default api;