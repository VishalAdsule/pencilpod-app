import { getParentProfile } from "./profile.api";
import { getStudentProfile } from "./student.api";

export interface AttendanceHomeworkData {
  label: string;
  attendance: number;
  homework: number;
}

export interface NoticeItem {
  id: string;
  title: string;
  date: string;
}

export interface ExaminationInfo {
  id: string;
  examName: string;
  date: string;
  description: string;
}

export interface HomeDashboardResponse {
  studentName: string;
  welcomeMessage: string;
  attendanceHomework: AttendanceHomeworkData[];
  notices: NoticeItem[];
  examination: ExaminationInfo;
}

export const getHomeDashboard = async (
  parentUserId: string,
): Promise<{ data: HomeDashboardResponse }> => {
  const parentRes = await getParentProfile(parentUserId);
  const studentId = parentRes.data.data.user[0]?.student_id;
  if (!studentId) throw new Error("No student linked to this parent");

  const studentRes = await getStudentProfile(studentId);
  const student = studentRes.data.data.student.personal_details;

  return {
    data: { studentName: student.firstname },
  };
};
