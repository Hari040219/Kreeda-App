export interface Teacher {
  id?: number;
  fullName: string;
  email: string;
  phone: string;
  schoolName: string;
  schoolAddress: string;
  passwordHash: string;
  profileImageUri?: string;
  createdAt: number;
}

export interface Student {
  id?: number;
  fullName: string;
  age: number;
  gender: string;
  classGrade: string;
  semester?: string;
  section: string;
  rollNumber: string;
  usn?: string;
  college?: string;
  primarySport: string;
  secondarySport?: string;
  height: number;
  weight: number;
  bmi: number;
  guardianName: string;
  guardianContact: string;
  address: string;
  medicalNotes?: string;
  profileImageUri?: string;
  createdByTeacherId: number;
  createdAt: number;
}

export interface Performance {
  id?: number;
  studentId: number;
  testType: string;
  value: number;
  unit: string;
  attemptNumber: number;
  date: number;
  remarks?: string;
}

export interface Attendance {
  id?: number;
  studentId: number;
  date: number;
  status: 'Present' | 'Absent' | 'Late';
}

export interface Achievement {
  id?: number;
  studentId: number;
  title: string;
  level: 'School' | 'District' | 'State' | 'National';
  date: number;
  description?: string;
}
