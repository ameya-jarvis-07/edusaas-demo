import React from 'react';
import {
  Building2,
  Users,
  TrendingUp,
  IndianRupee,
  DollarSign
} from 'lucide-react';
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
  Legend
} from 'recharts';
import { StatCard } from '../../components/shared/StatCard';
import { ChartCard } from '../../components/shared/ChartCard';
import { DataTable } from '../../components/shared/DataTable';
import { mockInstitutions } from '../../data/institutions';
import { mockInstitutionGrowth, mockRevenue } from '../../data/reports';
import { Badge } from '@/components/ui/badge';

export const SuperAdminDashboard: React.FC = () => {
  // Aggregate stats
  const totalInstitutions = mockInstitutions.length;
  const totalStudents = mockInstitutions.reduce((sum, inst) => sum + inst.students, 0);
  const totalStaff = mockInstitutions.reduce((sum, inst) => sum + inst.staff, 0);
  const totalRevenue = mockInstitutions.reduce((sum, inst) => sum + inst.revenue, 0);

  const columns = [
    {
      header: "Institution Name",
      accessorKey: "name",
      cell: (inst: any) => (
        <div className="font-semibold text-foreground">{inst.name}</div>
      )
    },
    { header: "Type", accessorKey: "type" },
    { header: "Students", accessorKey: "students" },
    { header: "Staff", accessorKey: "staff" },
    {
      header: "Revenue",
      accessorKey: "revenue",
      cell: (inst: any) => `$${inst.revenue.toLocaleString()}`
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (inst: any) => (
        <Badge
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            inst.status === 'Active'
              ? 'bg-success/15 text-success hover:bg-success/20'
              : 'bg-muted-foreground/15 text-muted-foreground hover:bg-muted-foreground/20'
          }`}
        >
          {inst.status}
        </Badge>
      )
    }
  ];

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Super Admin Overview</h1>
        <p className="text-sm text-muted-foreground">Monitor platform performance, growth, and subscription revenue.</p>
      </div>

      {/* Stats Cards Row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Institutions"
          value={totalInstitutions}
          icon={<Building2 className="h-5 w-5" />}
          change="+3"
          trend="up"
        />
        <StatCard
          title="Total Students"
          value={totalStudents.toLocaleString()}
          icon={<Users className="h-5 w-5" />}
          change="+1,240"
          trend="up"
        />
        <StatCard
          title="Total Staff"
          value={totalStaff.toLocaleString()}
          icon={<Users className="h-5 w-5" />}
          change="+85"
          trend="up"
        />
        <StatCard
          title="Monthly SaaS ARR"
          value={`$${totalRevenue.toLocaleString()}`}
          icon={<DollarSign className="h-5 w-5" />}
          change="+$24,500"
          trend="up"
        />
      </div>

      {/* Growth & Revenue Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartCard title="Institution Growth" description="Monthly registration count of new school networks">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockInstitutionGrowth} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                labelStyle={{ fontWeight: 'bold', color: '#0f172a' }}
              />
              <Line type="monotone" dataKey="count" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="SaaS Revenue Overview" description="Total subscription revenue generated per month">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={mockRevenue} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }}
                formatter={(value: any) => [`$${value.toLocaleString()}`, 'Revenue']}
              />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Recent Institutions Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-foreground">Recent Institutions</h2>
        <DataTable
          columns={columns}
          data={mockInstitutions.slice(0, 5)}
          emptyMessage="No institutions registered recently."
        />
      </div>
    </div>
  );
};
export default SuperAdminDashboard;
