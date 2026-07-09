import React, { useState } from 'react';
import { Check, X, ShieldAlert, Sparkles, CheckCircle } from 'lucide-react';
import { mockLeaves } from '../../data/leaves';
import { LeaveRequest } from '../../types';
import { StatCard } from '../../components/shared/StatCard';
import { DataTable } from '../../components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export const Leaves: React.FC = () => {
  const [leaves, setLeaves] = useState<LeaveRequest[]>(mockLeaves);
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Stats Calculations
  const pending = leaves.filter(l => l.status === 'Pending').length;
  const approved = leaves.filter(l => l.status === 'Approved').length;
  const rejected = leaves.filter(l => l.status === 'Rejected').length;

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleApprove = (id: string) => {
    setLeaves(prev =>
      prev.map(l => (l.id === id ? { ...l, status: 'Approved' as const } : l))
    );
    triggerAlert(`Leave request ${id} successfully approved.`);
  };

  const handleReject = (id: string) => {
    setLeaves(prev =>
      prev.map(l => (l.id === id ? { ...l, status: 'Rejected' as const } : l))
    );
    triggerAlert(`Leave request ${id} rejected.`);
  };

  const columns = [
    {
      header: "Request ID",
      accessorKey: "id",
      cell: (req: LeaveRequest) => (
        <span className="font-semibold text-primary">{req.id}</span>
      )
    },
    {
      header: "Employee",
      accessorKey: "staffName",
      cell: (req: LeaveRequest) => (
        <div>
          <div className="font-semibold text-foreground">{req.staffName}</div>
          <div className="text-[10px] text-muted-foreground">ID: {req.staffId}</div>
        </div>
      )
    },
    { header: "Leave Type", accessorKey: "leaveType" },
    {
      header: "Dates",
      accessorKey: "dates",
      cell: (req: LeaveRequest) => (
        <div className="text-sm">
          <div>{req.fromDate} to {req.toDate}</div>
        </div>
      )
    },
    {
      header: "Reason",
      accessorKey: "reason",
      cell: (req: LeaveRequest) => (
        <span className="text-muted-foreground line-clamp-1 max-w-[200px]">{req.reason}</span>
      )
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (req: LeaveRequest) => (
        <Badge
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            req.status === 'Approved' ? 'bg-success/15 text-success' :
            req.status === 'Pending' ? 'bg-warning/15 text-warning' : 'bg-destructive/15 text-destructive'
          }`}
        >
          {req.status}
        </Badge>
      )
    },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: (req: LeaveRequest) => (
        <div className="flex items-center gap-2">
          {req.status === 'Pending' ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleApprove(req.id)}
                className="h-8.5 px-2.5 rounded-lg border-success/30 hover:bg-success/10 text-success hover:text-success flex items-center gap-1"
              >
                <Check className="h-3.5 w-3.5" />
                Approve
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleReject(req.id)}
                className="h-8.5 px-2.5 rounded-lg border-destructive/30 hover:bg-destructive/10 text-destructive hover:text-destructive flex items-center gap-1"
              >
                <X className="h-3.5 w-3.5" />
                Reject
              </Button>
            </>
          ) : (
            <span className="text-xs text-muted-foreground italic">Processed</span>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Toast alert banner */}
      {alertMsg && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground font-bold px-4 py-3 rounded-xl shadow-lg border border-primary/20 flex items-center gap-2">
          <CheckCircle className="h-4.5 w-4.5" />
          <span className="text-xs">{alertMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Leave Management</h1>
        <p className="text-sm text-muted-foreground">Approve, deny, and audit staff paid and unpaid leaves requests.</p>
      </div>

      {/* Stats cards */}
      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard
          title="Pending Requests"
          value={pending}
          icon={<ClockIcon className="h-5 w-5 text-warning" />}
        />
        <StatCard
          title="Approved Requests"
          value={approved}
          icon={<CheckIcon className="h-5 w-5 text-success" />}
        />
        <StatCard
          title="Rejected Requests"
          value={rejected}
          icon={<XIcon className="h-5 w-5 text-destructive" />}
        />
      </div>

      {/* Leaves table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-foreground">Pending & Past Leave Audits</h2>
        <DataTable
          columns={columns}
          data={leaves}
          emptyMessage="No leave requests submitted."
        />
      </div>
    </div>
  );
};

// Mini Helper Icons to avoid naming collision
const ClockIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
);
const CheckIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><polyline points="20 6 9 17 4 12"/></svg>
);
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

export default Leaves;
