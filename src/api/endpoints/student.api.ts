// Student profile API.
// Location: src/api/endpoints/student.api.ts   (new file)
//
// IMPORTANT: copy the axios import line from the top of your profile.api.ts.
// If that file uses a different import (for example `import { axiosInstance } from ...`),
// change the line below to match it.
import axiosInstance from "../axiosInstance";

export interface StudentPersonalDetails {
  id: string;
  admission_no: string | null;
  roll_no: string | null;
  admission_date: string | null;
  firstname: string | null;
  middlename: string | null;
  lastname: string | null;
  image: string | null;
  mobileno: string | null;
  email: string | null;
  dob: string | null;
  gender: string | null;
  blood_group: string | null;
  religion: string | null;
  category: string | null;
  height: string | null;
  weight: string | null;
  measurement_date: string | null;
  current_address: string | null;
  permanent_address: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  father_name: string | null;
  father_phone: string | null;
  mother_name: string | null;
  mother_phone: string | null;
  guardian_name: string | null;
  guardian_relation: string | null;
  guardian_phone: string | null;
  guardian_email: string | null;
  class: string | null;
  section: string | null;
  house_name: string | null;
  username: string | null;
  is_active: string | null;
  // any other field the API sends
  [key: string]: string | null | undefined;
}

export interface StudentTransportDetails {
  transport_fees: string | null;
  route_title: string | null;
  vehicle_no: string | null;
  driver_name: string | null;
  driver_contact: string | null;
  [key: string]: string | null | undefined;
}

export interface StudentHostelDetails {
  hostel_name: string | null;
  room_no: string | null;
  room_type: string | null;
  [key: string]: string | null | undefined;
}

export interface StudentProfileResponse {
  status: boolean;
  message: string;
  data: {
    student: {
      personal_details: StudentPersonalDetails;
      transport_details: StudentTransportDetails;
      hostel_details: StudentHostelDetails;
    };
    student_id: number;
  };
}

export const getStudentProfile = (studentId: string | number) =>
  axiosInstance.get<StudentProfileResponse>("/user/student/studentProfile", {
    params: { student_id: studentId },
  });

// "Rohan Pramod Kharate"
export const getStudentFullName = (p?: StudentPersonalDetails | null) =>
  [p?.firstname, p?.middlename, p?.lastname].filter(Boolean).join(" ");
