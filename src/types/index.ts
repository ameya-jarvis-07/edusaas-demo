export interface Student {
  id: string;
  name: string;
  class: string;
  section: string;
  parentName: string;
  parentPhone: string;
  email: string;
  feeStatus: 'Paid' | 'Pending' | 'Overdue';
  attendance: number; // percentage, e.g. 92
  enrollDate: string;
  address: string;
  documents: string[];
}

export interface Staff {
  id: string;
  name: string;
  department: string;
  designation: string;
  salary: number;
  leaveBalance: number;
  phone: string;
  email: string;
  joiningDate: string;
}

export interface Fee {
  id: string;
  studentId: string;
  studentName: string;
  amount: number;
  dueDate: string;
  paidDate?: string;
  status: 'Paid' | 'Pending' | 'Overdue';
  type: 'Tuition' | 'Transport' | 'Hostel' | 'Exam';
}

export interface Institution {
  id: string;
  name: string;
  type: string;
  students: number;
  staff: number;
  revenue: number;
  status: 'Active' | 'Inactive';
  joinedDate: string;
  plan: 'Basic' | 'Professional' | 'Enterprise';
}

export interface LeaveRequest {
  id: string;
  staffId: string;
  staffName: string;
  leaveType: 'Casual' | 'Sick' | 'Maternity' | 'Paternity' | 'Unpaid';
  fromDate: string;
  toDate: string;
  status: 'Pending' | 'Approved' | 'Rejected';
  reason: string;
}

export interface SalaryRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  department: string;
  salary: number;
  month: string; // e.g. "June 2026"
  status: 'Paid' | 'Pending';
}

export interface AttendanceReport {
  date: string; // e.g. "2026-06-01" or Month name
  present: number;
  absent: number;
}

export interface NotificationRecord {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface InstitutionGrowth {
  month: string;
  count: number;
}

export interface MonthlyRevenue {
  month: string;
  revenue: number;
}
