import axios from "axios";
import { useAuthStore } from "../store/authStore";

export const API_BASE_URL = "http://localhost:8000"

export const api = axios.create({
    baseURL: API_BASE_URL,
    timeout:15000,
})

api.interceptors.request.use((config) => {
    const token = useAuthStore.getState().accessToken;
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
})

