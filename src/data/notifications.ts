import { NotificationRecord } from '../types';

export const mockNotifications: NotificationRecord[] = [
  { id: "NTF001", title: "New Leave Request", message: "Sunita Deshpande (Math HOD) requested 3 days of leave.", time: "10 mins ago", read: false, type: "info" },
  { id: "NTF002", title: "Fee Payment Received", message: "Aarav Sharma's parent paid Tuition Fee of $15,000.", time: "45 mins ago", read: false, type: "success" },
  { id: "NTF003", title: "Low Attendance Alert", message: "Ishaan Verma's attendance has dropped below 75%.", time: "2 hours ago", read: false, type: "warning" },
  { id: "NTF004", title: "System Maintenance Scheduled", message: "SaaS platform will be down for 2 hours on Sunday 2 AM EST.", time: "5 hours ago", read: true, type: "info" },
  { id: "NTF005", title: "Subscription Renewed", message: "Oakridge Public School renewed their Enterprise plan.", time: "1 day ago", read: true, type: "success" },
  { id: "NTF006", title: "New Institution Registered", message: "DPS Kids Pre-School signed up for a Free Trial.", time: "1 day ago", read: true, type: "info" },
  { id: "NTF007", title: "Salary Dispute Logged", message: "Anil Kulkarni raised a query about unpaid leaves in June payroll.", time: "2 days ago", read: true, type: "error" },
  { id: "NTF008", title: "Payment Overdue Alert", message: "10 students have pending fees past their due date.", time: "2 days ago", read: true, type: "warning" },
  { id: "NTF009", title: "Report Card Generated", message: "Class 10-A science report cards are ready for review.", time: "3 days ago", read: true, type: "success" },
  { id: "NTF010", title: "Staff Leave Balance Updated", message: "Annual leave balance updated for all active employees.", time: "4 days ago", read: true, type: "info" },
  { id: "NTF011", title: "New Ticket Received", message: "Rosary Matriculation School requested a custom branding feature.", time: "4 days ago", read: true, type: "info" },
  { id: "NTF012", title: "Database Backup Completed", message: "Nightly backup completed successfully. 0 errors.", time: "5 days ago", read: true, type: "success" },
  { id: "NTF013", title: "Exam Schedule Published", message: "Class 8-12 final term exam schedule is now live.", time: "1 week ago", read: true, type: "info" },
  { id: "NTF014", title: "Staff Resignation", message: "Karan Johar (Drama Coach) submitted resignation letter.", time: "1 week ago", read: true, type: "warning" },
  { id: "NTF015", title: "Revenue Milestone Reached", message: "Monthly SaaS ARR crossed $1.2M USD.", time: "1 week ago", read: true, type: "success" },
  { id: "NTF016", title: "Bulk SMS Delivered", message: "Payment reminders successfully sent to 45 parents.", time: "1 week ago", read: true, type: "success" },
  { id: "NTF017", title: "Security Alert", message: "Failed login attempts detected from IP 192.168.1.100.", time: "2 weeks ago", read: true, type: "error" },
  { id: "NTF018", title: "Hostel Fee Outstanding", message: "Akash Patel hostel fees are 10 days overdue.", time: "2 weeks ago", read: true, type: "warning" },
  { id: "NTF019", title: "Teacher Certification Uploaded", message: "Dr. Sarah D'Souza uploaded new TEFL certificate.", time: "2 weeks ago", read: true, type: "info" },
  { id: "NTF020", title: "Parent Query Received", message: "Yashasvi Jaiswal's father requested a parent-teacher meeting.", time: "3 weeks ago", read: true, type: "info" }
];
