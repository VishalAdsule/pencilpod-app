import axiosInstance from "../axiosInstance";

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

const DUMMY_DASHBOARD: HomeDashboardResponse = {
  studentName: "Aarav",
  welcomeMessage: "Have a wonderful and productive week ahead!",
  attendanceHomework: [
    { label: "Mon", attendance: 90, homework: 80 },
    { label: "Tue", attendance: 100, homework: 60 },
    { label: "Wed", attendance: 85, homework: 90 },
    { label: "Thu", attendance: 95, homework: 70 },
    { label: "Fri", attendance: 100, homework: 100 },
  ],
  notices: [
    { id: "1", title: "PTA Meeting on 28th Sept", date: "23 Sep 2026" },
    { id: "2", title: "School closed for holiday", date: "20 Sep 2026" },
    {
      id: "3",
      title: "Annual Sports Day registration open",
      date: "18 Sep 2026",
    },
  ],
  examination: {
    id: "e1",
    examName: "Mid-Term Examination",
    date: "5 Oct 2026",
    description:
      "Mid-term exams start next week. Syllabus has been shared on the notice board. Please ensure your child revises the given topics.",
  },
};

export const getHomeDashboard = (): Promise<{
  data: HomeDashboardResponse;
}> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ data: DUMMY_DASHBOARD });
    }, 500); // simulates network delay
  });
};
