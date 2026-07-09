import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Briefcase, DollarSign, Calendar } from 'lucide-react';
import { mockStaff } from '../../data/staff';
import { Staff } from '../../types';
import { SearchBar } from '../../components/shared/SearchBar';
import { Pagination } from '../../components/shared/Pagination';
import { DataTable } from '../../components/shared/DataTable';
import { ConfirmDialog } from '../../components/shared/ConfirmDialog';
import { FormModal } from '../../components/shared/FormModal';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const StaffList: React.FC = () => {
  const [staff, setStaff] = useState<Staff[]>(mockStaff);
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add/Edit Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    department: 'Science',
    designation: 'Assistant Teacher',
    salary: '',
    leaveBalance: '12',
    phone: '',
    email: '',
  });

  // Delete State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter staff
  const filteredStaff = staff.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(search.toLowerCase()) || 
                          member.id.toLowerCase().includes(search.toLowerCase()) ||
                          member.designation.toLowerCase().includes(search.toLowerCase());
    const matchesDept = deptFilter === 'All' || member.department === deptFilter;
    return matchesSearch && matchesDept;
  });

  // Pagination Math
  const totalPages = Math.ceil(filteredStaff.length / itemsPerPage);
  const paginatedStaff = filteredStaff.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleOpenAdd = () => {
    setEditingStaff(null);
    setFormData({
      name: '',
      department: 'Science',
      designation: 'Assistant Teacher',
      salary: '45000',
      leaveBalance: '12',
      phone: '',
      email: '',
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (member: Staff, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingStaff(member);
    setFormData({
      name: member.name,
      department: member.department,
      designation: member.designation,
      salary: String(member.salary),
      leaveBalance: String(member.leaveBalance),
      phone: member.phone,
      email: member.email,
    });
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStaff) {
      setStaff(prev => prev.map(s => s.id === editingStaff.id ? {
        ...s,
        name: formData.name,
        department: formData.department,
        designation: formData.designation,
        salary: Number(formData.salary),
        leaveBalance: Number(formData.leaveBalance),
        phone: formData.phone,
        email: formData.email
      } : s));
    } else {
      const newId = `STF${String(staff.length + 1).padStart(3, '0')}`;
      const newMember: Staff = {
        id: newId,
        name: formData.name,
        department: formData.department,
        designation: formData.designation,
        salary: Number(formData.salary),
        leaveBalance: Number(formData.leaveBalance),
        phone: formData.phone,
        email: formData.email,
        joiningDate: new Date().toISOString().split('T')[0]
      };
      setStaff([newMember, ...staff]);
    }
    setIsFormOpen(false);
  };

  const handleOpenDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setDeletingId(id);
    setIsDeleteOpen(true);
  };

  const handleConfirmDelete = () => {
    if (deletingId) {
      setStaff(prev => prev.filter(s => s.id !== deletingId));
      setDeletingId(null);
    }
  };

  const columns = [
    {
      header: "Employee ID",
      accessorKey: "id",
      cell: (member: Staff) => (
        <span className="font-semibold text-primary">{member.id}</span>
      )
    },
    {
      header: "Name",
      accessorKey: "name",
      cell: (member: Staff) => (
        <div>
          <div className="font-semibold text-foreground">{member.name}</div>
          <div className="text-[10px] text-muted-foreground">{member.email}</div>
        </div>
      )
    },
    { header: "Department", accessorKey: "department" },
    { header: "Designation", accessorKey: "designation" },
    {
      header: "Salary",
      accessorKey: "salary",
      cell: (member: Staff) => `$${member.salary.toLocaleString()}`
    },
    { header: "Leave Balance", accessorKey: "leaveBalance", cell: (member: Staff) => `${member.leaveBalance} Days` },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: (member: Staff) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => handleOpenEdit(member, e)}
            className="h-8.5 w-8.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => handleOpenDelete(member.id, e)}
            className="h-8.5 w-8.5 rounded-lg text-destructive hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Staff & Faculty</h1>
          <p className="text-sm text-muted-foreground">Manage school educators, administrators, and general staff records.</p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/95">
          <Plus className="h-4.5 w-4.5" />
          Add Employee
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch">
        <SearchBar
          placeholder="Search by ID, name, designation..."
          value={search}
          onChange={(val) => { setSearch(val); setCurrentPage(1); }}
        />
        <div className="w-40">
          <Select value={deptFilter} onValueChange={(val) => { setDeptFilter(val || 'All'); setCurrentPage(1); }}>
            <SelectTrigger className="rounded-xl bg-card border-border">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent className="bg-card border-border">
              <SelectItem value="All">All Departments</SelectItem>
              <SelectItem value="Science">Science</SelectItem>
              <SelectItem value="Mathematics">Mathematics</SelectItem>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Social Studies">Social Studies</SelectItem>
              <SelectItem value="Administration">Administration</SelectItem>
              <SelectItem value="Computer Science">Computer Science</SelectItem>
              <SelectItem value="Music">Music</SelectItem>
              <SelectItem value="Art & Drama">Art & Drama</SelectItem>
              <SelectItem value="Physical Education">Physical Education</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={paginatedStaff}
        emptyMessage="No staff members match the filters."
      />

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Add / Edit Staff Modal */}
      <FormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingStaff ? "Edit Employee Records" : "Register New Employee"}
        description="Fill out general corporate information below."
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label className="text-sm font-semibold">Employee Name</Label>
            <Input
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g. Dr. Ramesh Chandra"
              className="rounded-xl bg-surface border-border"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Email Address</Label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@institution.edu"
                className="rounded-xl bg-surface border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Phone Contact</Label>
              <Input
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+91 98765 43210"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Department</Label>
              <Select
                value={formData.department}
                onValueChange={(val) => setFormData({ ...formData, department: val || 'Science' })}
              >
                <SelectTrigger className="rounded-xl bg-card border-border">
                  <SelectValue placeholder="Department" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Science">Science</SelectItem>
                  <SelectItem value="Mathematics">Mathematics</SelectItem>
                  <SelectItem value="English">English</SelectItem>
                  <SelectItem value="Social Studies">Social Studies</SelectItem>
                  <SelectItem value="Administration">Administration</SelectItem>
                  <SelectItem value="Computer Science">Computer Science</SelectItem>
                  <SelectItem value="Music">Music</SelectItem>
                  <SelectItem value="Art & Drama">Art & Drama</SelectItem>
                  <SelectItem value="Physical Education">Physical Education</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Designation</Label>
              <Input
                required
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                placeholder="e.g. Senior Teacher"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Monthly Salary ($)</Label>
              <Input
                type="number"
                required
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                placeholder="60000"
                className="rounded-xl bg-surface border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Leave Balance (Days)</Label>
              <Input
                type="number"
                required
                value={formData.leaveBalance}
                onChange={(e) => setFormData({ ...formData, leaveBalance: e.target.value })}
                placeholder="15"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="rounded-xl border-border text-foreground hover:bg-muted">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/95">
              Save Records
            </Button>
          </div>
        </form>
      </FormModal>

      {/* Delete dialog */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Employee Profile"
        description="Are you sure you want to delete this staff record? Payroll history logs will be archived."
        confirmText="Confirm Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  );
};
export default StaffList;
