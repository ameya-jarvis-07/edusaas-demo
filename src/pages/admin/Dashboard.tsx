import React from 'react';
import {
  Users,
  GraduationCap,
  AlertCircle,
  TrendingUp,
  DollarSign,
  Calendar
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar
} from 'recharts';
import { StatCard } from '../../components/shared/StatCard';
import { ChartCard } from '../../components/shared/ChartCard';
import { mockStudents } from '../../data/students';
import { mockStaff } from '../../data/staff';
import { mockFees } from '../../data/fees';
import { mockAttendance } from '../../data/attendance';
import { mockNotifications } from '../../data/notifications';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

export const AdminDashboard: React.FC = () => {
  // Stats
  const studentCount = mockStudents.length;
  const staffCount = mockStaff.length;

  const collectedFees = mockFees
    .filter(f => f.status === 'Paid')
    .reduce((sum, f) => sum + f.amount, 0);

  const pendingFees = mockFees
    .filter(f => f.status === 'Pending' || f.status === 'Overdue')
    .reduce((sum, f) => sum + f.amount, 0);

  // Format fee charts data
  const feeChartData = [
    { month: 'May', Collected: 65000, Pending: 20000 },
    { month: 'Jun', Collected: 80000, Pending: 15000 },
    { month: 'Jul', Collected: collectedFees, Pending: pendingFees },
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">School Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Manage administrative tasks, monitor fee collection, and check student attendance.</p>
      </div>

      {/* Stats Cards Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Students"
          value={studentCount}
          icon={<GraduationCap className="h-5 w-5" />}
          change="+4"
          trend="up"
        />
        <StatCard
          title="Active Staff"
          value={staffCount}
          icon={<Users className="h-5 w-5" />}
          change="+2"
          trend="up"
        />
        <StatCard
          title="Pending Fees"
          value={`$${pendingFees.toLocaleString()}`}
          icon={<AlertCircle className="h-5 w-5" />}
          change="+$3,500"
          trend="down"
        />
        <StatCard
          title="Total Revenue Collected"
          value={`$${collectedFees.toLocaleString()}`}
          icon={<DollarSign className="h-5 w-5" />}
          change="+$18,200"
          trend="up"
        />
      </div>

      {/* Visual Analytics */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Fee Collection Area Chart */}
        <div className="lg:col-span-2">
          <ChartCard title="Fee Collection Trends" description="Monthly comparison between collected and pending student invoices">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={feeChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCollected" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPending" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                />
                <Area type="monotone" dataKey="Collected" stroke="#4f46e5" strokeWidth={2.5} fillOpacity={1} fill="url(#colorCollected)" />
                <Area type="monotone" dataKey="Pending" stroke="#f59e0b" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPending)" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        </div>

        {/* Attendance Bar Chart */}
        <ChartCard title="Student Attendance" description="Monthly overall student attendance averages">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockAttendance.slice(4, 9)} margin={{ top: 10, right: 5, left: -25, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="date" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[60, 100]} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
              />
              <Bar dataKey="present" name="Present %" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Activity panel */}
      <div className="grid gap-6 md:grid-cols-3">
        <Card className="md:col-span-3 border border-border bg-card shadow-sm rounded-xl overflow-hidden">
          <CardHeader className="border-b border-border pb-4">
            <CardTitle className="text-base font-bold text-foreground">Recent Activities & System Logs</CardTitle>
          </CardHeader>
          <CardContent className="divide-y divide-border p-0">
            {mockNotifications.slice(0, 4).map((log, index) => (
              <div key={log.id || index} className="flex items-center gap-4 px-6 py-4 hover:bg-muted/10 transition-colors">
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-medium text-sm ${
                  log.type === 'success' ? 'bg-success/10 text-success' :
                  log.type === 'warning' ? 'bg-warning/10 text-warning' :
                  log.type === 'error' ? 'bg-destructive/10 text-destructive' : 'bg-primary/10 text-primary'
                }`}>
                  <Calendar className="h-4 w-4" />
                </div>
                <div className="flex-1 space-y-1">
                  <h4 className="text-sm font-semibold text-foreground">{log.title}</h4>
                  <p className="text-xs text-muted-foreground">{log.message}</p>
                </div>
                <div className="text-xs text-muted-foreground shrink-0">{log.time}</div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
export default AdminDashboard;
