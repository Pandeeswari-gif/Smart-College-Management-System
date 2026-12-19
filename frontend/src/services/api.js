
const API_URL = "http://localhost:5001";

export const getData = async (endpoint) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${endpoint.replace(/^\/+/, "")}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch data");
  }

  return data;
};

export const addData = async (endpoint, formData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/${endpoint.replace(/^\/+/, "")}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(formData)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add data");
  }

  return data;
};

export default API_URL;
