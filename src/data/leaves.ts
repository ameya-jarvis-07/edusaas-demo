import { LeaveRequest } from '../types';

export const mockLeaves: LeaveRequest[] = [
  { id: "LR001", staffId: "STF002", staffName: "Sunita Deshpande", leaveType: "Casual", fromDate: "2026-07-10", toDate: "2026-07-12", status: "Pending", reason: "Family function in hometown" },
  { id: "LR002", staffId: "STF003", staffName: "Anil Kulkarni", leaveType: "Sick", fromDate: "2026-07-05", toDate: "2026-07-06", status: "Approved", reason: "Viral fever and doctor recommended rest" },
  { id: "LR003", staffId: "STF004", staffName: "Dr. Sarah D'Souza", leaveType: "Casual", fromDate: "2026-07-20", toDate: "2026-07-21", status: "Pending", reason: "Personal work at bank" },
  { id: "LR004", staffId: "STF007", staffName: "Vikram Rathore", leaveType: "Sick", fromDate: "2026-07-02", toDate: "2026-07-03", status: "Approved", reason: "Dental treatment" },
  { id: "LR005", staffId: "STF008", staffName: "Meenakshi Iyer", leaveType: "Casual", fromDate: "2026-07-18", toDate: "2026-07-18", status: "Rejected", reason: "Attending friend's marriage (HOD denied due to exams)" },
  { id: "LR006", staffId: "STF011", staffName: "Arvind Kejriwal", leaveType: "Casual", fromDate: "2026-07-14", toDate: "2026-07-15", status: "Pending", reason: "Household maintenance" },
  { id: "LR007", staffId: "STF014", staffName: "Satya Nadella", leaveType: "Unpaid", fromDate: "2026-08-01", toDate: "2026-08-10", status: "Pending", reason: "Higher education exams" },
  { id: "LR008", staffId: "STF015", staffName: "Sunder Pichai", leaveType: "Sick", fromDate: "2026-06-25", toDate: "2026-06-26", status: "Approved", reason: "Severe migraine" },
  { id: "LR009", staffId: "STF017", staffName: "Karan Johar", leaveType: "Casual", fromDate: "2026-07-25", toDate: "2026-07-28", status: "Pending", reason: "Attending theater workshop" },
  { id: "LR010", staffId: "STF019", staffName: "Mary Kom", leaveType: "Casual", fromDate: "2026-07-08", toDate: "2026-07-10", status: "Approved", reason: "Inter-school sports meet delegation" },
  { id: "LR011", staffId: "STF021", staffName: "Gita Gopinath", leaveType: "Sick", fromDate: "2026-07-06", toDate: "2026-07-07", status: "Approved", reason: "Stomach infection" },
  { id: "LR012", staffId: "STF023", staffName: "Prannoy Roy", leaveType: "Casual", fromDate: "2026-07-11", toDate: "2026-07-12", status: "Pending", reason: "Urgent travel to Delhi" },
  { id: "LR013", staffId: "STF005", staffName: "Prakash Raj", leaveType: "Casual", fromDate: "2026-06-20", toDate: "2026-06-22", status: "Approved", reason: "Annual sports academy meet" },
  { id: "LR014", staffId: "STF009", staffName: "Harish Pillai", leaveType: "Casual", fromDate: "2026-07-29", toDate: "2026-07-31", status: "Pending", reason: "Family trip" },
  { id: "LR015", staffId: "STF012", staffName: "Nirmala Sitharaman", leaveType: "Casual", fromDate: "2026-06-15", toDate: "2026-06-15", status: "Approved", reason: "Financial seminar presentation" },
  { id: "LR016", staffId: "STF001", staffName: "Dr. Ramesh Chandra", leaveType: "Casual", fromDate: "2026-07-13", toDate: "2026-07-13", status: "Approved", reason: "Advisory board meeting" },
  { id: "LR017", staffId: "STF006", staffName: "Shalini Sen", leaveType: "Casual", fromDate: "2026-07-16", toDate: "2026-07-17", status: "Pending", reason: "Daughter's school admission interview" },
  { id: "LR018", staffId: "STF024", staffName: "Sudha Murthy", leaveType: "Casual", fromDate: "2026-07-22", toDate: "2026-07-24", status: "Pending", reason: "Literary fest attendance" },
  { id: "LR019", staffId: "STF010", staffName: "Geeta Phogat", leaveType: "Casual", fromDate: "2026-06-10", toDate: "2026-06-12", status: "Approved", reason: "Wrestling coach orientation" },
  { id: "LR020", staffId: "STF018", staffName: "A.R. Rahman", leaveType: "Casual", fromDate: "2026-07-05", toDate: "2026-07-06", status: "Rejected", reason: "Music studio recording (HOD denied due to practice sessions)" }
];
