import axios from "axios";

const BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL;

export interface LoginPayload {
  username: string;
  password: string;
}

export interface UserData {
  id: string;
  username: string;
  role: string;
  is_active: string;
  lang_id: string;
}

export interface LoginResponseData {
  user: UserData[];
  token: string;
}

export interface LoginResponse {
  status: boolean;
  message: string;
  data: LoginResponseData;
}

export const loginApi = (payload: LoginPayload) => {
  return axios.post<LoginResponse>(`${BASE_URL}/site/userlogin`, payload, {
    headers: { "Content-Type": "application/json" },
  });
};
