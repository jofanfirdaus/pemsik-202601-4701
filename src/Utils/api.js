import axios from "axios";

// saat di-deploy: /api (fungsi di Vercel), saat dev: json-server di laptop
const baseURL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD ? "/api" : "http://localhost:3000");

const api = axios.create({ baseURL });

export default api;