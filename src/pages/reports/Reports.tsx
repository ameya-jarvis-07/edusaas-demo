import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';
import { ChartCard } from '../../components/shared/ChartCard';
import { mockRevenue, mockFeeCollection, mockStudentDistribution, mockStaffDistribution } from '../../data/reports';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#3b82f6', '#ec4899'];

export const Reports: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Analytical Reports</h1>
        <p className="text-sm text-muted-foreground">Deep dive into financial projections, fee receivables, student distributions, and staff records.</p>
      </div>

      {/* Grid containing 4 charts */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Chart 1: Revenue Chart */}
        <ChartCard title="Monthly Revenue Projection" description="Total subscription software sales generated this year">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockRevenue} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="revenue" name="Revenue ($)" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 2: Fee Collection Chart */}
        <ChartCard title="Student Fee Collection Breakdown" description="Comparison between collected amount and pending invoices">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockFeeCollection} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <Legend verticalAlign="top" height={36} iconType="circle" fontSize={12} />
              <Bar dataKey="collected" name="Collected" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pending" name="Pending" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 3: Student Distribution */}
        <ChartCard title="Student Distribution by Class Category" description="Demographics split across learning levels">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockStudentDistribution}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {mockStudentDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <Legend verticalAlign="bottom" iconType="circle" fontSize={11} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Chart 4: Staff Distribution */}
        <ChartCard title="Staff Count by Teaching Department" description="Active teacher registrations across academic subjects">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={mockStaffDistribution}
                cx="50%"
                cy="45%"
                innerRadius={0}
                outerRadius={80}
                dataKey="value"
              >
                {mockStaffDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
              <Legend verticalAlign="bottom" iconType="circle" fontSize={11} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>
    </div>
  );
};
export default Reports;
