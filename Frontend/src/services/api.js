const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:1000/api";

function getToken() {
  return localStorage.getItem("tweety_token");
}

async function request(
  endpointPath,
  { method = "GET", body: requestBody } = {}
) {
  const headers = { "Content-Type": "application/json" };
  const token = getToken();
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const response = await fetch(`${BASE_URL}${endpointPath}`, {
    method,
    headers,
    body: requestBody ? JSON.stringify(requestBody) : undefined,
  });
  if (!response.ok) {
    let errorMessage = "Request failed";
    const isJsonError = (response.headers.get("content-type") || "").includes(
      "application/json"
    );
    if (isJsonError) {
      const errorData = await response.json();
      errorMessage = errorData.message || errorMessage;
    }
    throw new Error(errorMessage);
  }
  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json")) return response.json();
  return response.text();
}

export const api = {
  get: (endpointPath) => request(endpointPath),
  post: (endpointPath, requestBody) =>
    request(endpointPath, { method: "POST", body: requestBody }),
  put: (endpointPath, requestBody) =>
    request(endpointPath, { method: "PUT", body: requestBody }),
  delete: (endpointPath) => request(endpointPath, { method: "DELETE" }),
};
