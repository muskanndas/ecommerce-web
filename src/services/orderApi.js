import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/orders";

// Get all orders
export const getAllOrders = async () => {
  return axios.get(API_BASE_URL);
};

// Get order by ID
export const getOrderById = async (id) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

// Update order status
export const updateOrderStatus = async (id, statusData) => {
  return axios.put(`${API_BASE_URL}/${id}`, statusData);
};

// Cancel/delete order
export const cancelOrder = async (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};
