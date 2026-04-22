import axios, { AxiosError } from "axios";
import { axiosInstance } from "@/lib/axios";
import type {
  ApiErrorResponse,
  AuthResponse,
  GetCaloriesPayload,
  CalorieResult,
  LoginPayload,
  RateLimitMeta,
  RegisterPayload,
} from "@/types";

export class ApiError extends Error {
  statusCode: number;
  error: string;
  retryAfter?: number;
  rateLimit?: RateLimitMeta;

  constructor(payload: {
    message: string;
    statusCode: number;
    error: string;
    retryAfter?: number;
    rateLimit?: RateLimitMeta;
  }) {
    super(payload.message);
    this.name = "ApiError";
    this.statusCode = payload.statusCode;
    this.error = payload.error;
    this.retryAfter = payload.retryAfter;
    this.rateLimit = payload.rateLimit;
  }
}

function buildApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorResponse>;
    const data = axiosError.response?.data;

    return new ApiError({
      message: data?.message || "Something went wrong",
      error: data?.error || "Request Failed",
      statusCode: data?.status_code || axiosError.response?.status || 500,
      retryAfter: data?.retryAfter,
      rateLimit: {
        limit: Number(axiosError.response?.headers?.["ratelimit-limit"]) || undefined,
        remaining:
          Number(axiosError.response?.headers?.["ratelimit-remaining"]) || undefined,
        reset: axiosError.response?.headers?.["ratelimit-reset"] || undefined,
      },
    });
  }

  return new ApiError({
    message: "Unexpected error occurred",
    error: "Unknown Error",
    statusCode: 500,
  });
}

export async function registerUser(payload: RegisterPayload): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.post<AuthResponse>("/api/auth/register", payload);
    return response.data;
  } catch (error) {
    throw buildApiError(error);
  }
}

export async function loginUser(payload: LoginPayload): Promise<AuthResponse> {
  try {
    const response = await axiosInstance.post<AuthResponse>("/api/auth/login", payload);
    return response.data;
  } catch (error) {
    throw buildApiError(error);
  }
}

export async function getCalories(
  payload: GetCaloriesPayload,
): Promise<CalorieResult> {
  try {
    const response = await axiosInstance.post<CalorieResult>("/api/get-calories", payload);
    return response.data;
  } catch (error) {
    throw buildApiError(error);
  }
}