const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://misti-blood-bank.onrender.com"
).replace(/\/$/, "");

export default API_BASE_URL;
