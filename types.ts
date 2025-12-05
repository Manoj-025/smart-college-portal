
export enum UserRole {
  ADMIN = 'admin',
  STUDENT = 'student'
}

export interface User {
  _id: string;
  name: string;
  email: string;
  role: UserRole;
  password?: string; // Only used for seeding/mocking
  // Extended fields for students
  phone?: string;
  course?: string;
  year?: string;
  roll?: string;
}

export interface PendingStudent {
  _id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  course: string;
  year: string;
  roll: string;
  requestedAt: string;
}

export interface Notice {
  _id: string;
  title: string;
  content: string;
  date: string;
  postedBy: string;
}

export interface Assignment {
  _id: string;
  title: string;
  description: string;
  link: string;
  dueDate: string;
  postedBy: string;
}

export interface AttendanceRecord {
  date: string;
  status: 'Present' | 'Absent';
}

export interface StudentAttendance {
  studentId: string;
  studentName: string;
  records: AttendanceRecord[];
}

export interface MarksRecord {
  subject: string;
  score: number;
  maxScore: number;
}

export interface StudentMarks {
  studentId: string;
  records: MarksRecord[];
}

export interface AuthResponse {
  success: boolean;
  user?: User;
  message?: string;
}
