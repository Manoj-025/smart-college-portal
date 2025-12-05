
import { User, UserRole, Notice, Assignment, StudentAttendance, StudentMarks, AuthResponse, PendingStudent } from '../types';

// Constants for LocalStorage keys
const USERS_KEY = 'scp_users';
const PENDING_STUDENTS_KEY = 'scp_pending_students';
const NOTICES_KEY = 'scp_notices';
const ASSIGNMENTS_KEY = 'scp_assignments';
const ATTENDANCE_KEY = 'scp_attendance';
const MARKS_KEY = 'scp_marks';

// Initial Seed Data
const seedData = () => {
  if (!localStorage.getItem(USERS_KEY)) {
    const admin: User = { _id: 'admin1', name: 'Admin User', email: 'admin@college.edu', password: 'admin123', role: UserRole.ADMIN };
    const student1: User = { _id: 'std1', name: 'John Doe', email: 'john@student.edu', password: '123', role: UserRole.STUDENT, course: 'CS', year: '4', roll: '101' };
    const student2: User = { _id: 'std2', name: 'Jane Smith', email: 'jane@student.edu', password: '123', role: UserRole.STUDENT, course: 'IT', year: '4', roll: '102' };
    localStorage.setItem(USERS_KEY, JSON.stringify([admin, student1, student2]));
  }
  if (!localStorage.getItem(PENDING_STUDENTS_KEY)) {
    localStorage.setItem(PENDING_STUDENTS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(NOTICES_KEY)) {
    localStorage.setItem(NOTICES_KEY, JSON.stringify([
      { _id: 'n1', title: 'Welcome to Smart College', content: 'Classes begin next week.', date: new Date().toISOString().split('T')[0], postedBy: 'Admin' }
    ]));
  }
  if (!localStorage.getItem(ASSIGNMENTS_KEY)) {
    localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify([]));
  }
  if (!localStorage.getItem(ATTENDANCE_KEY)) {
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify([
      { studentId: 'std1', studentName: 'John Doe', records: [] },
      { studentId: 'std2', studentName: 'Jane Smith', records: [] }
    ]));
  }
  if (!localStorage.getItem(MARKS_KEY)) {
    localStorage.setItem(MARKS_KEY, JSON.stringify([
      { studentId: 'std1', records: [] },
      { studentId: 'std2', records: [] }
    ]));
  }
};

seedData();

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- Auth Services ---

export const loginAPI = async (email: string, password: string): Promise<AuthResponse> => {
  await delay(500);
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    const { password, ...userWithoutPass } = user;
    return { success: true, user: userWithoutPass as User };
  }
  return { success: false, message: 'Invalid credentials or account not approved yet.' };
};

// --- Registration & Approval Services ---

export const registerStudentAPI = async (studentData: Omit<PendingStudent, '_id' | 'requestedAt'>): Promise<{ success: boolean; message: string }> => {
  await delay(500);
  const pending: PendingStudent[] = JSON.parse(localStorage.getItem(PENDING_STUDENTS_KEY) || '[]');
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');

  // Check if email already exists
  if (users.find(u => u.email === studentData.email) || pending.find(p => p.email === studentData.email)) {
    return { success: false, message: 'Email already registered or pending approval.' };
  }

  const newPending: PendingStudent = {
    ...studentData,
    _id: Math.random().toString(36).substr(2, 9),
    requestedAt: new Date().toISOString()
  };

  pending.push(newPending);
  localStorage.setItem(PENDING_STUDENTS_KEY, JSON.stringify(pending));
  return { success: true, message: 'Registration successful! Please wait for admin approval.' };
};

export const getPendingStudentsAPI = async (): Promise<PendingStudent[]> => {
  await delay(300);
  return JSON.parse(localStorage.getItem(PENDING_STUDENTS_KEY) || '[]');
};

export const approveStudentAPI = async (id: string): Promise<void> => {
  await delay(300);
  const pending: PendingStudent[] = JSON.parse(localStorage.getItem(PENDING_STUDENTS_KEY) || '[]');
  const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
  
  const studentIndex = pending.findIndex(p => p._id === id);
  if (studentIndex === -1) return;

  const student = pending[studentIndex];
  
  // Move to Users
  const newUser: User = {
    _id: student._id, // Keep same ID or generate new
    name: student.name,
    email: student.email,
    password: student.password,
    role: UserRole.STUDENT,
    phone: student.phone,
    course: student.course,
    year: student.year,
    roll: student.roll
  };

  users.push(newUser);
  pending.splice(studentIndex, 1);

  // Initialize empty attendance and marks records
  const attendance = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
  attendance.push({ studentId: newUser._id, studentName: newUser.name, records: [] });
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(attendance));

  const marks = JSON.parse(localStorage.getItem(MARKS_KEY) || '[]');
  marks.push({ studentId: newUser._id, records: [] });
  localStorage.setItem(MARKS_KEY, JSON.stringify(marks));

  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  localStorage.setItem(PENDING_STUDENTS_KEY, JSON.stringify(pending));
};

export const rejectStudentAPI = async (id: string): Promise<void> => {
  await delay(300);
  const pending: PendingStudent[] = JSON.parse(localStorage.getItem(PENDING_STUDENTS_KEY) || '[]');
  const newPending = pending.filter(p => p._id !== id);
  localStorage.setItem(PENDING_STUDENTS_KEY, JSON.stringify(newPending));
};

// --- Data Services ---

export const getNoticesAPI = async (): Promise<Notice[]> => {
  await delay(200);
  return JSON.parse(localStorage.getItem(NOTICES_KEY) || '[]');
};

export const addNoticeAPI = async (notice: Omit<Notice, '_id'>): Promise<Notice> => {
  await delay(300);
  const notices: Notice[] = JSON.parse(localStorage.getItem(NOTICES_KEY) || '[]');
  const newNotice = { ...notice, _id: Math.random().toString(36).substr(2, 9) };
  notices.unshift(newNotice);
  localStorage.setItem(NOTICES_KEY, JSON.stringify(notices));
  return newNotice;
};

export const getAssignmentsAPI = async (): Promise<Assignment[]> => {
  await delay(200);
  return JSON.parse(localStorage.getItem(ASSIGNMENTS_KEY) || '[]');
};

export const addAssignmentAPI = async (assignment: Omit<Assignment, '_id'>): Promise<Assignment> => {
  await delay(300);
  const assignments: Assignment[] = JSON.parse(localStorage.getItem(ASSIGNMENTS_KEY) || '[]');
  const newAssign = { ...assignment, _id: Math.random().toString(36).substr(2, 9) };
  assignments.unshift(newAssign);
  localStorage.setItem(ASSIGNMENTS_KEY, JSON.stringify(assignments));
  return newAssign;
};

export const getAllAttendanceAPI = async (): Promise<StudentAttendance[]> => {
  await delay(200);
  return JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
};

export const markAttendanceAPI = async (studentId: string, status: 'Present' | 'Absent', date: string) => {
  await delay(200);
  const data: StudentAttendance[] = JSON.parse(localStorage.getItem(ATTENDANCE_KEY) || '[]');
  const studentIdx = data.findIndex(d => d.studentId === studentId);
  
  if (studentIdx > -1) {
    // Check if already marked for this date
    const existingRecordIdx = data[studentIdx].records.findIndex(r => r.date === date);
    if (existingRecordIdx > -1) {
      data[studentIdx].records[existingRecordIdx].status = status;
    } else {
      data[studentIdx].records.push({ date, status });
    }
    localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(data));
  }
};

export const getMarksAPI = async (studentId?: string): Promise<StudentMarks[]> => {
  await delay(200);
  const allMarks: StudentMarks[] = JSON.parse(localStorage.getItem(MARKS_KEY) || '[]');
  if (studentId) {
    return allMarks.filter(m => m.studentId === studentId);
  }
  return allMarks;
};

export const addMarkAPI = async (studentId: string, subject: string, score: number, maxScore: number) => {
  await delay(200);
  const allMarks: StudentMarks[] = JSON.parse(localStorage.getItem(MARKS_KEY) || '[]');
  const studentIdx = allMarks.findIndex(m => m.studentId === studentId);
  
  if (studentIdx > -1) {
    allMarks[studentIdx].records.push({ subject, score, maxScore });
  } else {
    // Should verify student exists in real app, simplified here
    allMarks.push({ studentId, records: [{ subject, score, maxScore }] });
  }
  localStorage.setItem(MARKS_KEY, JSON.stringify(allMarks));
};

export const getUsersAPI = async (): Promise<User[]> => {
    // Only return students for dropdowns
    const users: User[] = JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    return users.filter(u => u.role === UserRole.STUDENT);
}
