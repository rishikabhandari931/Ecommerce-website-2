import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getProducts = () => API.get("/products");
export const addProduct = (data) => API.post("/products", data);
export const buyProduct = (id) => API.post(`/buy/${id}`);