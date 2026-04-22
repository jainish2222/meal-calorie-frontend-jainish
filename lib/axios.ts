"use client";

import axios, { AxiosError } from "axios";
import { useAuthStore } from "@/stores/authStore";
import { ROUTES } from "@/constants/routes";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

export const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; status_code?: number }>) => {
    const status = error.response?.status;
    if (status === 403) {
      useAuthStore.getState().logout();
      if (typeof window !== "undefined") {
        window.location.href = ROUTES.LOGIN;
      }
    }
    return Promise.reject(error);
  },
);