// contains header builders  
export const buildHttpRequestHeader = (
  customHeaders = {},
  auth = false,
  token = null,
  contentType = "application/json"
) => {
  const headers = {
    ...customHeaders,
  };

  if (contentType && contentType !== "multipart/form-data") {
    headers["Content-Type"] = contentType;
  }

  // Attach JWT token if the endpoint requires authentication
  if (auth && token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
};