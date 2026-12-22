
// =====================================
// API CONFIGURATION
// =====================================

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5001"
).replace(/\/+$/, "");

// =====================================
// COMMON API REQUEST FUNCTION
// =====================================

const apiRequest = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const response = await fetch(
    `${API_URL}/${endpoint.replace(/^\/+/, "")}`,
    {
      ...options,
      headers: {
        ...(options.body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),

        ...(token
          ? { Authorization: `Bearer ${token}` }
          : {}),

        ...options.headers
      }
    }
  );

  let data;

  try {
    data = await response.json();
  } catch {
    throw new Error("Invalid server response");
  }

  if (!response.ok) {
    throw new Error(data.message || "API request failed");
  }

  return data;
};

// =====================================
// GET REQUEST
// =====================================

export const getData = async (endpoint) => {
  return apiRequest(endpoint, {
    method: "GET"
  });
};

// =====================================
// POST REQUEST
// =====================================

export const addData = async (endpoint, formData) => {
  return apiRequest(endpoint, {
    method: "POST",
    body: JSON.stringify(formData)
  });
};

// =====================================
// PUT REQUEST
// =====================================

export const updateData = async (endpoint, formData) => {
  return apiRequest(endpoint, {
    method: "PUT",
    body: JSON.stringify(formData)
  });
};

// =====================================
// DELETE REQUEST
// =====================================

export const deleteData = async (endpoint) => {
  return apiRequest(endpoint, {
    method: "DELETE"
  });
};

// =====================================
// FORM DATA UPLOAD
// =====================================

export const uploadData = async (endpoint, formData) => {
  return apiRequest(endpoint, {
    method: "POST",
    body: formData
  });
};

export default API_URL;
