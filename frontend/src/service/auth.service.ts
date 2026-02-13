import axiosInstance from "../api/axios";

export interface LoginDto {
  email: string;
  password: string;
}

export const login = async (data: LoginDto) => {
  const response = await axiosInstance.post("/auth/login", data);
  return response.data;
};
