import axios, { AxiosError } from 'axios';
import type { ApiError } from '@/types';

export const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000/api/v1';

export const apiClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // JWT is stored in HTTP-only cookie
  headers: { 'Content-Type': 'application/json' },
});

// ─── Response interceptor: unwrap data or throw ApiError ─────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiError>) => {
    const apiError: ApiError = error.response?.data ?? {
      success: false,
      status: 'error',
      message: error.message ?? 'Something went wrong',
    };
    return Promise.reject(apiError);
  }
);