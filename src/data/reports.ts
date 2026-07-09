import { InstitutionGrowth, MonthlyRevenue } from '../types';

export const mockInstitutionGrowth: InstitutionGrowth[] = [
  { month: "Jan", count: 12 },
  { month: "Feb", count: 14 },
  { month: "Mar", count: 18 },
  { month: "Apr", count: 22 },
  { month: "May", count: 28 },
  { month: "Jun", count: 35 },
  { month: "Jul", count: 42 },
  { month: "Aug", count: 50 },
  { month: "Sep", count: 58 },
  { month: "Oct", count: 65 },
  { month: "Nov", count: 72 },
  { month: "Dec", count: 80 }
];

export const mockRevenue: MonthlyRevenue[] = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 60000 },
  { month: "Apr", revenue: 65000 },
  { month: "May", revenue: 78000 },
  { month: "Jun", revenue: 95000 },
  { month: "Jul", revenue: 110000 },
  { month: "Aug", revenue: 125000 },
  { month: "Sep", revenue: 140000 },
  { month: "Oct", revenue: 155000 },
  { month: "Nov", revenue: 172000 },
  { month: "Dec", revenue: 190000 }
];

export const mockFeeCollection = [
  { month: "Jan", collected: 85000, pending: 15000 },
  { month: "Feb", collected: 90000, pending: 10000 },
  { month: "Mar", collected: 95000, pending: 5000 },
  { month: "Apr", collected: 70000, pending: 30000 },
  { month: "May", collected: 60000, pending: 40000 },
  { month: "Jun", collected: 80000, pending: 20000 },
  { month: "Jul", collected: 115000, pending: 15000 }
];

export const mockStudentDistribution = [
  { name: "Pre-Primary", value: 120 },
  { name: "Primary (1-5)", value: 450 },
  { name: "Middle (6-8)", value: 380 },
  { name: "Secondary (9-10)", value: 500 },
  { name: "Sr. Secondary (11-12)", value: 350 }
];

export const mockStaffDistribution = [
  { name: "Mathematics", value: 5 },
  { name: "Science", value: 8 },
  { name: "English", value: 6 },
  { name: "Social Studies", value: 4 },
  { name: "Administration", value: 7 },
  { name: "Physical Education", value: 4 },
  { name: "Computer Science", value: 3 }
];
