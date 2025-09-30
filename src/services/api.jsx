import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/users";

export const registerUser = async (userData) => {
  return axios.post(`${API_BASE_URL}/register`, userData);
};

export const loginUser = async (credentials) => {
  try {
    const response = await API.post(`${API_BASE_URL}/login`, credentials);
    return response.data; // expected: { token, user, ... }
  } catch (error) {
    // Throw error so component can handle it
    throw error.response?.data || { message: "Login failed" };
  }
};