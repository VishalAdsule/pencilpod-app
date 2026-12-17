import axiosInstance from "../axiosInstance";

export interface ParentProfile {
  id: string;
  user_id: string;
  username: string;
  childs: string;
  role: string;
  lang_id: string;
  currency_id: string;
  is_active: string;
  created_at: string;
  updated_at: string | null;
  student_id: string;
  language: string | null;
  lastname: string;
  name: string;
}

export interface ParentProfileResponse {
  status: boolean;
  message: string;
  data: {
    user: ParentProfile[];
    user_id: number;
  };
}

export const getParentProfile = (userId: string) => {
  return axiosInstance.get<ParentProfileResponse>(
    `/user/user/parentProfile?user_id=${userId}`,
  );
};
