import axios from "axios";

const api = axios.create({
  baseURL: "https://space-backend-2tzj.onrender.com",
});

export default api;