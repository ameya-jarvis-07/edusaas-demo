import React, { useState } from 'react';
import {
  DollarSign,
  Plus,
  Send,
  FileDown,
  TrendingUp,
  Search,
  CheckCircle,
  Clock,
  AlertTriangle,
  Receipt
} from 'lucide-react';
import { mockFees } from '../../data/fees';
import { Fee } from '../../types';
import { StatCard } from '../../components/shared/StatCard';
import { SearchBar } from '../../components/shared/SearchBar';
import { Pagination } from '../../components/shared/Pagination';
import { DataTable } from '../../components/shared/DataTable';
import { FormModal } from '../../components/shared/FormModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const Fees: React.FC = () => {
  const [fees, setFees] = useState<Fee[]>(mockFees);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add Payment Modal State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formData, setFormData] = useState({
    studentId: 'STU001',
    studentName: '',
    amount: '',
    dueDate: '',
    status: 'Pending' as 'Paid' | 'Pending' | 'Overdue',
    type: 'Tuition' as 'Tuition' | 'Transport' | 'Hostel' | 'Exam',
  });

  // Action Messages (Simulated)
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Stats Calculations
  const collected = fees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);
  const pending = fees.filter(f => f.status === 'Pending').reduce((sum, f) => sum + f.amount, 0);
  const overdue = fees.filter(f => f.status === 'Overdue').reduce((sum, f) => sum + f.amount, 0);
  const totalDue = collected + pending + overdue;

  // Filter fees
  const filteredFees = fees.filter(fee => {
    const matchesSearch = fee.studentName.toLowerCase().includes(search.toLowerCase()) || 
                          fee.studentId.toLowerCase().includes(search.toLowerCase()) ||
                          fee.id.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'All' || fee.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination Math
  const totalPages = Math.ceil(filteredFees.length / itemsPerPage);
  const paginatedFees = filteredFees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleOpenAdd = () => {
    setFormData({
      studentId: 'STU002',
      studentName: '',
      amount: '',
      dueDate: new Date().toISOString().split('T')[0],
      status: 'Pending',
      type: 'Tuition',
    });
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newId = `FEE${String(fees.length + 1).padStart(3, '0')}`;
    const newFee: Fee = {
      id: newId,
      studentId: formData.studentId,
      studentName: formData.studentName || 'Unknown Student',
      amount: Number(formData.amount),
      dueDate: formData.dueDate,
      status: formData.status,
      type: formData.type,
      paidDate: formData.status === 'Paid' ? new Date().toISOString().split('T')[0] : undefined
    };

    setFees([newFee, ...fees]);
    setIsFormOpen(false);
    triggerAlert(`Payment invoice ${newId} logged successfully!`);
  };

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 4000);
  };

  const handleSendReminder = (fee: Fee, e: React.MouseEvent) => {
    e.stopPropagation();
    triggerAlert(`Reminder email successfully sent to ${fee.studentName}'s parent.`);
  };

  const handleGenerateReceipt = (fee: Fee, e: React.MouseEvent) => {
    e.stopPropagation();
    triggerAlert(`Receipt generated and sent for invoice ${fee.id}.`);
  };

  const columns = [
    {
      header: "Invoice ID",
      accessorKey: "id",
      cell: (fee: Fee) => (
        <span className="font-semibold text-primary">{fee.id}</span>
      )
    },
    {
      header: "Student",
      accessorKey: "studentName",
      cell: (fee: Fee) => (
        <div>
          <div className="font-semibold text-foreground">{fee.studentName}</div>
          <div className="text-[10px] text-muted-foreground">ID: {fee.studentId}</div>
        </div>
      )
    },
    { header: "Type", accessorKey: "type" },
    {
      header: "Amount",
      accessorKey: "amount",
      cell: (fee: Fee) => `$${fee.amount.toLocaleString()}`
    },
    { header: "Due Date", accessorKey: "dueDate" },
    {
      header: "Status",
      accessorKey: "status",
      cell: (fee: Fee) => (
        <Badge
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            fee.status === 'Paid' ? 'bg-success/15 text-success hover:bg-success/20' :
            fee.status === 'Pending' ? 'bg-warning/15 text-warning hover:bg-warning/20' :
            'bg-destructive/15 text-destructive hover:bg-destructive/20'
          }`}
        >
          {fee.status}
        </Badge>
      )
    },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: (fee: Fee) => (
        <div className="flex items-center gap-2">
          {fee.status !== 'Paid' ? (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => handleSendReminder(fee, e)}
              className="rounded-lg text-xs h-8 px-2.5 border-border hover:bg-muted text-foreground flex items-center gap-1"
            >
              <Send className="h-3 w-3" />
              Remind
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              onClick={(e) => handleGenerateReceipt(fee, e)}
              className="rounded-lg text-xs h-8 px-2.5 border-border hover:bg-muted text-foreground flex items-center gap-1"
            >
              <Receipt className="h-3 w-3" />
              Receipt
            </Button>
          )}
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Toast Alert Banner */}
      {alertMsg && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground font-bold px-4 py-3 rounded-xl shadow-lg border border-primary/20 flex items-center gap-2 animate-bounce">
          <CheckCircle className="h-4.5 w-4.5" />
          <span className="text-xs">{alertMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Fee Management</h1>
          <p className="text-sm text-muted-foreground">Track billing structures, student invoicing status, and payments logs.</p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/95">
          <Plus className="h-4.5 w-4.5" />
          Add Payment Record
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Due"
          value={`$${totalDue.toLocaleString()}`}
          icon={<DollarSign className="h-5 w-5" />}
        />
        <StatCard
          title="Collected"
          value={`$${collected.toLocaleString()}`}
          icon={<CheckCircle className="h-5 w-5 text-success" />}
        />
        <StatCard
          title="Pending"
          value={`$${pending.toLocaleString()}`}
          icon={<Clock className="h-5 w-5 text-warning" />}
        />
        <StatCard
          title="Overdue"
          value={`$${overdue.toLocaleString()}`}
          icon={<AlertTriangle className="h-5 w-5 text-destructive" />}
        />
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch">
        <SearchBar
          placeholder="Search by student, invoice ID..."
          value={search}
          onChange={(val) => { setSearch(val); setCurrentPage(1); }}
        />
        <div className="w-40">
          <Select value={statusFilter} onValueChange={(val) => { setStatusFilter(val || 'All'); setCurrentPage(1); }}>
            <SelectTrigger className="rounded-xl bg-card border-border">
              <SelectValue placeholder="Invoice Status" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="All">All Invoices</SelectItem>
              <SelectItem value="Paid">Paid</SelectItem>
              <SelectItem value="Pending">Pending</SelectItem>
              <SelectItem value="Overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main invoices table */}
      <DataTable
        columns={columns}
        data={paginatedFees}
        emptyMessage="No billing records found."
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Add Payment Modal */}
      <FormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="Add Payment Invoice"
        description="Enter payment information for a student."
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Student Name</Label>
            <Input
              required
              value={formData.studentName}
              onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
              placeholder="e.g. Aarav Sharma"
              className="rounded-xl bg-surface border-border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Student ID</Label>
              <Input
                required
                value={formData.studentId}
                onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                placeholder="STU001"
                className="rounded-xl bg-surface border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Amount ($)</Label>
              <Input
                type="number"
                required
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="15000"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Billing Type</Label>
              <Select
                value={formData.type}
                onValueChange={(val: any) => setFormData({ ...formData, type: val })}
              >
                <SelectTrigger className="rounded-xl bg-card border-border">
                  <SelectValue placeholder="Billing Type" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Tuition">Tuition</SelectItem>
                  <SelectItem value="Transport">Transport</SelectItem>
                  <SelectItem value="Hostel">Hostel</SelectItem>
                  <SelectItem value="Exam">Exam</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Due Date</Label>
              <Input
                type="date"
                required
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">Initial Status</Label>
            <Select
              value={formData.status}
              onValueChange={(val: any) => setFormData({ ...formData, status: val })}
            >
              <SelectTrigger className="rounded-xl bg-card border-border">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="rounded-xl border-border text-foreground hover:bg-muted">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/95">
              Log Invoice
            </Button>
          </div>
        </form>
      </FormModal>
    </div>
  );
};
export default Fees;
