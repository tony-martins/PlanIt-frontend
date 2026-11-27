import api from "../api/axios";
import { API_ENDPOINTS } from "../api/endpoints";
import type { LoginData, RegisterData } from "../types/auth";

export const authService = {
  register: async (data: RegisterData) => {
    const formData = new FormData();

    formData.append("name", data.name);
    formData.append("email", data.email);
    formData.append("password", data.password);

    if (data.phoneNo) {
      formData.append("phoneNo", data.phoneNo);
    }

    if (data.avatar) {
      formData.append("avatar", data.avatar);
    }

    const response = await api.post(API_ENDPOINTS.AUTH.REGISTER, formData);

    return response.data;
  },

  login: async (data: LoginData) => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGIN, data);

    return response.data;
  },

  getMe: async () => {
    const response = await api.get(API_ENDPOINTS.AUTH.ME);

    return response.data;
  },

  logout: async () => {
    const response = await api.post(API_ENDPOINTS.AUTH.LOGOUT);

    return response.data;
  },
};
