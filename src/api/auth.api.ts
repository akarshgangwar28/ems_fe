import { apiClient } from "./client";
import { ENDPOINTS } from "./endpoints";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  data:{
    token: string;
  }
}

export const loginApi = async (data: LoginPayload): Promise<LoginResponse> => {
  const response = await apiClient.post(ENDPOINTS.LOGIN, data);
  return response.data;
};

export const profileApi = async () => {
  const response = await apiClient.get(ENDPOINTS.PROFILE);
  return response.data;
}

