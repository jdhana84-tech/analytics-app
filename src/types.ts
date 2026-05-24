export type UserRole = 'admin' | 'teacher' | 'student';

export interface User {
  _id: string; 
  uid?: string; // Legacy field for compatibility in some places
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  createdAt?: string;
}

export interface Student {
  _id: string;
  userId: string | User;
  studentId: string;
  department: string;
  semester: number;
  attendancePercentage: number;
}

export interface Mark {
  _id: string;
  studentId: string;
  subject: string;
  marks: number;
  maxScore: number;
  teacherId: string;
  date: string;
}

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  deadline: string;
  teacherId: string;
  subject: string;
}

export interface Attendance {
  _id: string;
  studentId: string;
  totalDays: number;
  presentDays: number;
  lastUpdated: string;
}

export interface ActivityLog {
  _id: string;
  type: string;
  description: string;
  userId: string;
  timestamp: string;
}
