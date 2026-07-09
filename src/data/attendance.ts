import { AttendanceReport } from '../types';

export const mockAttendance: AttendanceReport[] = [
  { date: "Jan", present: 92, absent: 8 },
  { date: "Feb", present: 94, absent: 6 },
  { date: "Mar", present: 95, absent: 5 },
  { date: "Apr", present: 89, absent: 11 },
  { date: "May", present: 85, absent: 15 },
  { date: "Jun", present: 91, absent: 9 },
  { date: "Jul", present: 93, absent: 7 },
  { date: "Aug", present: 92, absent: 8 },
  { date: "Sep", present: 94, absent: 6 },
  { date: "Oct", present: 96, absent: 4 },
  { date: "Nov", present: 95, absent: 5 },
  { date: "Dec", present: 90, absent: 10 }
];

export const mockStudentAttendanceHistory = [
  { month: "Jan", attendance: 95 },
  { month: "Feb", attendance: 97 },
  { month: "Mar", attendance: 98 },
  { month: "Apr", attendance: 92 },
  { month: "May", attendance: 88 },
  { month: "Jun", attendance: 94 }
];
