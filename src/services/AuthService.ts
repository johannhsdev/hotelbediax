import api from "../api/api";
import type { AuthUser } from "../interfaces/IUser";

export interface RegisterPayload {
  [key: string]: any; // Puedes mejorar esto más adelante con interfaces específicas por tipo
}

export interface RegisterResponse {
  message: string;
  user: any;
  token?: string;
}

export interface LoginPayload {
  email: string;
  password: string;
  device_name?: string;
}

export interface LoginResponse {
  data: {
    attributes: AuthUser;
    token: string;
  };
}

export const loginUser = async (
  credentials: LoginPayload
): Promise<LoginResponse> => {
  const response = await api.post<LoginResponse>("/login", {
    ...credentials,
    device_name: credentials.device_name ?? "web",
  });

  return response.data;
};

export const logoutUser = async () => {
  await api.post("/logout");
};