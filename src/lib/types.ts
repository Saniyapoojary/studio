export type DayOfWeek = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

export interface Subject {
  id: string;
  name: string;
  faculty: string;
  day: DayOfWeek;
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  room?: string;
}

export interface AttendanceRecord {
  subjectId: string;
  attendedClasses: number;
  totalClasses: number;
  lastUpdated: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
}