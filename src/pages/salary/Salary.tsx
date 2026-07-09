import React, { useState } from 'react';
import { DollarSign, CheckCircle2, Clock, Search, CreditCard } from 'lucide-react';
import { mockSalaries } from '../../data/salary';
import { SalaryRecord } from '../../types';
import { StatCard } from '../../components/shared/StatCard';
import { SearchBar } from '../../components/shared/SearchBar';
import { Pagination } from '../../components/shared/Pagination';
import { DataTable } from '../../components/shared/DataTable';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Salary: React.FC = () => {
  const [salaries, setSalaries] = useState<SalaryRecord[]>(mockSalaries);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Stats Calculations
  const paidSalary = salaries.filter(s => s.status === 'Paid').reduce((sum, s) => sum + s.salary, 0);
  const pendingSalary = salaries.filter(s => s.status === 'Pending').reduce((sum, s) => sum + s.salary, 0);
  const totalPayroll = paidSalary + pendingSalary;

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleProcessPayroll = (id: string) => {
    setSalaries(prev =>
      prev.map(s => (s.id === id ? { ...s, status: 'Paid' as const } : s))
    );
    triggerAlert(`Payroll processed for record ${id}.`);
  };

  // Filter salaries
  const filteredSalaries = salaries.filter(record => {
    const matchesSearch = record.employeeName.toLowerCase().includes(search.toLowerCase()) || 
                          record.employeeId.toLowerCase().includes(search.toLowerCase()) ||
                          record.department.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || record.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination Math
  const totalPages = Math.ceil(filteredSalaries.length / itemsPerPage);
  const paginatedSalaries = filteredSalaries.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const columns = [
    {
      header: "Record ID",
      accessorKey: "id",
      cell: (record: SalaryRecord) => (
        <span className="font-semibold text-primary">{record.id}</span>
      )
    },
    {
      header: "Employee",
      accessorKey: "employeeName",
      cell: (record: SalaryRecord) => (
        <div>
          <div className="font-semibold text-foreground">{record.employeeName}</div>
          <div className="text-[10px] text-muted-foreground">{record.department} | ID: {record.employeeId}</div>
        </div>
      )
    },
    {
      header: "Amount",
      accessorKey: "salary",
      cell: (record: SalaryRecord) => `$${record.salary.toLocaleString()}`
    },
    { header: "Month", accessorKey: "month" },
    {
      header: "Status",
      accessorKey: "status",
      cell: (record: SalaryRecord) => (
        <Badge
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            record.status === 'Paid' ? 'bg-success/15 text-success hover:bg-success/20' :
            'bg-warning/15 text-warning hover:bg-warning/20'
          }`}
        >
          {record.status}
        </Badge>
      )
    },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: (record: SalaryRecord) => (
        <div className="flex items-center gap-2">
          {record.status === 'Pending' ? (
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleProcessPayroll(record.id)}
              className="h-8 px-2.5 rounded-lg border-border hover:bg-muted text-foreground flex items-center gap-1"
            >
              <CreditCard className="h-3 w-3" />
              Pay Salary
            </Button>
          ) : (
            <span className="text-xs text-success font-medium">Disbursed</span>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Alert popup */}
      {alertMsg && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground font-bold px-4 py-3 rounded-xl shadow-lg border border-primary/20 flex items-center gap-2">
          <CheckCircle2 className="h-4.5 w-4.5" />
          <span className="text-xs">{alertMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Staff Salaries & Payroll</h1>
        <p className="text-sm text-muted-foreground">Manage employee compensation plans, disburse salaries, and audit monthly accounting.</p>
      </div>

      {/* Payroll Stats */}
      <div className="grid gap-6 sm:grid-cols-3">
        <StatCard
          title="Total Payroll Amount"
          value={`$${totalPayroll.toLocaleString()}`}
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          title="Disbursed (Paid)"
          value={`$${paidSalary.toLocaleString()}`}
          icon={<CheckCircle2 className="h-5 w-5 text-success" />}
        />
        <StatCard
          title="Outstanding (Pending)"
          value={`$${pendingSalary.toLocaleString()}`}
          icon={<Clock className="h-5 w-5 text-warning" />}
        />
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch">
        <SearchBar
          placeholder="Search employee, department..."
          value={search}
          onChange={(val) => { setSearch(val); setCurrentPage(1); }}
        />
        <div className="w-40">
          <Select value={statusFilter} onValueChange={(val) => { setStatusFilter(val || 'All'); setCurrentPage(1); }}>
            <SelectTrigger className="rounded-xl bg-card border-border">
              <SelectValue placeholder="Payroll Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={paginatedSalaries}
        emptyMessage="No payroll records found."
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};
export default Salary;
