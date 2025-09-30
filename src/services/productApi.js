import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/products";

// Get all products
export const getAllProducts = async () => {
  return axios.get(API_BASE_URL);
};

// Get single product by ID
export const getProductById = async (id) => {
  return axios.get(`${API_BASE_URL}/${id}`);
};

// Add new product
export const addProduct = async (productData) => {
  return axios.post(API_BASE_URL, productData);
};

// Update product by ID
export const updateProduct = async (id, productData) => {
  return axios.put(`${API_BASE_URL}/${id}`, productData);
};

// Delete product by ID
export const deleteProduct = async (id) => {
  return axios.delete(`${API_BASE_URL}/${id}`);
};
