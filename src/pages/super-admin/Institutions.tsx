import React from 'react';
import { mockInstitutions } from '../../data/institutions';
import { DataTable } from '../../components/shared/DataTable';
import { Badge } from '@/components/ui/badge';

export const SuperAdminInstitutions: React.FC = () => {
  const columns = [
    { header: "ID", accessorKey: "id", cell: (i: any) => <span className="font-semibold text-primary">{i.id}</span> },
    { header: "Institution Name", accessorKey: "name", cell: (i: any) => <span className="font-semibold text-foreground">{i.name}</span> },
    { header: "Type", accessorKey: "type" },
    { header: "Plan Tier", accessorKey: "plan", cell: (i: any) => <Badge className="bg-primary/10 text-primary border-none font-semibold">{i.plan}</Badge> },
    { header: "Students", accessorKey: "students" },
    { header: "Staff", accessorKey: "staff" },
    { header: "Revenue", accessorKey: "revenue", cell: (i: any) => `$${i.revenue.toLocaleString()}` },
    { header: "Status", accessorKey: "status", cell: (i: any) => (
      <Badge className={i.status === 'Active' ? 'bg-success/15 text-success' : 'bg-muted-foreground/15 text-muted-foreground'}>{i.status}</Badge>
    )}
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Registered Institutions</h1>
        <p className="text-sm text-muted-foreground">Manage and monitor all school systems active on the SaaS platform.</p>
      </div>
      <DataTable columns={columns} data={mockInstitutions} />
    </div>
  );
};
export default SuperAdminInstitutions;
