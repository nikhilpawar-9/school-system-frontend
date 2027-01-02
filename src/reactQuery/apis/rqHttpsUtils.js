import template from "lodash.template";
import { buildHttpRequestHeader } from "../../utils/apiUtil";

const BASE_URL = (import.meta.env.VITE_API_URL || "http://localhost:8080/api").replace(/\/+$/, "");

export const rqCreateRequest = async (
  api,
  body = null,
  token = null,
  params = null,
  signal = null,
  contentType = "application/json"
) => {
  try {
    let endpoint = api.url;
    if (params) {
      endpoint = template(api.url)(params);
    }
    endpoint = endpoint.replace(/^\/+/, "");

    // attaches Authorization: Bearer <token> if api.auth is true
    const headers = buildHttpRequestHeader({}, api.auth, token, contentType);

    const options = {
      method: api.method,
      headers,
      signal,
    };

    if (body && api.method !== "GET" && api.method !== "HEAD") {
      options.body =
        contentType === "multipart/form-data" ? body : JSON.stringify(body);
    }

    // api call with endpoint
    const response = await fetch(`${BASE_URL}/${endpoint}`, options);

    const text = await response.text();
    let data = {};
    if (text) {
      try {
        data = JSON.parse(text);
      } catch {
        data = { message: text };
      }
    }

    if (!response.ok) {
      const errorMessage =
        data?.message || data?.error || `Request failed (${response.status})`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (error) {
    if (error.name === "AbortError") {
      throw error;
    }

    const cleanError = new Error(
      error.message || "Network error. Please check your connection."
    );
    cleanError.status = error.status;
    cleanError.data = error.data;
    throw cleanError;
  }
};


export const rqCreateMultipartRequest = async (
  api,
  formData,
  token = null,
  params = null,
  signal = null
) => {
  return rqCreateRequest(
    api,
    formData,
    token,
    params,
    signal,
    "multipart/form-data"
  );
};