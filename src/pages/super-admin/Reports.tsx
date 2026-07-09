import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import { ChartCard } from '../../components/shared/ChartCard';
import { mockRevenue } from '../../data/reports';

export const SuperAdminReports: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Super Admin Analytics</h1>
        <p className="text-sm text-muted-foreground">Examine global platforms revenues, tenant distribution metrics, and SaaS growth charts.</p>
      </div>

      <ChartCard title="Total ARR Breakdown" description="Monthly recurring revenue (MRR) aggregated across all active tenants">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={mockRevenue} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
            <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
            <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
            <Bar dataKey="revenue" name="ARR ($)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
};
export default SuperAdminReports;
