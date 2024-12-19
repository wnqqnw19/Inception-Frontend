import axios from "axios";

const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "";

const instance = axios.create({
  baseURL: baseUrl,
});

export default instance;