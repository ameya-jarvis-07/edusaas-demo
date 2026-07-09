import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Plus, Eye, Edit2, Trash2, ShieldAlert } from 'lucide-react';
import { mockStudents } from '../../data/students';
import { Student } from '../../types';
import { SearchBar } from '../../components/shared/SearchBar';
import { Pagination } from '../../components/shared/Pagination';
import { DataTable } from '../../components/shared/DataTable';
import { ConfirmDialog } from '../../components/shared/ConfirmDialog';
import { FormModal } from '../../components/shared/FormModal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const StudentList: React.FC = () => {
  const navigate = useNavigate();
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [search, setSearch] = useState('');
  const [classFilter, setClassFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Add/Edit Modal state
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  
  // Form fields
  const [formData, setFormData] = useState({
    name: '',
    class: '',
    section: 'A',
    parentName: '',
    parentPhone: '',
    email: '',
    feeStatus: 'Pending' as 'Paid' | 'Pending' | 'Overdue',
    attendance: 100,
    address: '',
  });

  // Delete State
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  // Filter students
  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase()) || 
                          student.id.toLowerCase().includes(search.toLowerCase()) ||
                          student.parentName.toLowerCase().includes(search.toLowerCase());
    
    const matchesClass = classFilter === 'All' || student.class === classFilter;
    const matchesStatus = statusFilter === 'All' || student.feeStatus === statusFilter;
    
    return matchesSearch && matchesClass && matchesStatus;
  });

  // Pagination Math
  const totalPages = Math.ceil(filteredStudents.length / itemsPerPage);
  const paginatedStudents = filteredStudents.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleOpenAdd = () => {
    setEditingStudent(null);
    setFormData({
      name: '',
      class: 'Class 10',
      section: 'A',
      parentName: '',
      parentPhone: '',
      email: '',
      feeStatus: 'Pending',
      attendance: 95,
      address: '',
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (student: Student, e: React.MouseEvent) => {
    e.stopPropagation();
    setEditingStudent(student);
    setFormData({
      name: student.name,
      class: student.class,
      section: student.section,
      parentName: student.parentName,
      parentPhone: student.parentPhone,
      email: student.email,
      feeStatus: student.feeStatus,
      attendance: student.attendance,
      address: student.address,
    });
    setIsFormOpen(true);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingStudent) {
      // Edit mode
      setStudents(prev => prev.map(s => s.id === editingStudent.id ? {
        ...s,
        ...formData
      } : s));
    } else {
      // Add mode
      const newId = `STU${String(students.length + 1).padStart(3, '0')}`;
      const newStudent: Student = {
        id: newId,
        ...formData,
        enrollDate: new Date().toISOString().split('T')[0],
        documents: ["Admission Form"]
      };
      setStudents([newStudent, ...students]);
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
      setStudents(prev => prev.filter(s => s.id !== deletingId));
      setDeletingId(null);
    }
  };

  const columns = [
    {
      header: "Student ID",
      accessorKey: "id",
      cell: (student: Student) => (
        <span className="font-semibold text-primary">{student.id}</span>
      )
    },
    {
      header: "Name",
      accessorKey: "name",
      cell: (student: Student) => (
        <div className="font-medium text-foreground">{student.name}</div>
      )
    },
    { header: "Class", accessorKey: "class", cell: (student: Student) => `${student.class}-${student.section}` },
    { header: "Parent", accessorKey: "parentName" },
    { header: "Phone", accessorKey: "parentPhone" },
    {
      header: "Fee Status",
      accessorKey: "feeStatus",
      cell: (student: Student) => (
        <Badge
          className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
            student.feeStatus === 'Paid' ? 'bg-success/15 text-success hover:bg-success/20' :
            student.feeStatus === 'Pending' ? 'bg-warning/15 text-warning hover:bg-warning/20' :
            'bg-destructive/15 text-destructive hover:bg-destructive/20'
          }`}
        >
          {student.feeStatus}
        </Badge>
      )
    },
    {
      header: "Actions",
      accessorKey: "actions",
      cell: (student: Student) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/students/${student.id}`)}
            className="h-8.5 w-8.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => handleOpenEdit(student, e)}
            className="h-8.5 w-8.5 rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={(e) => handleOpenDelete(student.id, e)}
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
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Students</h1>
          <p className="text-sm text-muted-foreground">Manage and filter school student registrations.</p>
        </div>
        <Button onClick={handleOpenAdd} className="rounded-xl flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/95">
          <Plus className="h-4.5 w-4.5" />
          Add Student
        </Button>
      </div>

      {/* Filters Toolbar */}
      <div className="flex flex-col md:flex-row gap-4 justify-between items-stretch">
        <SearchBar
          placeholder="Search by ID, name, parent..."
          value={search}
          onChange={(val) => { setSearch(val); setCurrentPage(1); }}
        />
        <div className="flex flex-wrap items-center gap-3">
          <div className="w-36">
            <Select value={classFilter} onValueChange={(val) => { setClassFilter(val || 'All'); setCurrentPage(1); }}>
              <SelectTrigger className="rounded-xl bg-card border-border">
                <SelectValue placeholder="Class" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="All">All Classes</SelectItem>
                <SelectItem value="Class 8">Class 8</SelectItem>
                <SelectItem value="Class 9">Class 9</SelectItem>
                <SelectItem value="Class 10">Class 10</SelectItem>
                <SelectItem value="Class 11">Class 11</SelectItem>
                <SelectItem value="Class 12">Class 12</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="w-36">
            <Select value={statusFilter} onValueChange={(val) => { setStatusFilter(val || 'All'); setCurrentPage(1); }}>
              <SelectTrigger className="rounded-xl bg-card border-border">
                <SelectValue placeholder="Fee Status" />
              </SelectTrigger>
              <SelectContent className="bg-card border-border">
                <SelectItem value="All">All Fees</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Overdue">Overdue</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Main Table */}
      <DataTable
        columns={columns}
        data={paginatedStudents}
        onRowClick={(student) => navigate(`/students/${student.id}`)}
        emptyMessage="No students found matching your filters."
      />

      {/* Pagination Controls */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />

      {/* Add / Edit Form Modal */}
      <FormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingStudent ? "Edit Student Details" : "Register New Student"}
        description={editingStudent ? "Modify standard information below" : "Enter personal and parental details below"}
      >
        <form onSubmit={handleFormSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Student Name</Label>
              <Input
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. Aditi Rao"
                className="rounded-xl bg-surface border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Email Address</Label>
              <Input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. name@email.com"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Class</Label>
              <Select
                value={formData.class}
                onValueChange={(val) => setFormData({ ...formData, class: val || 'Class 10' })}
              >
                <SelectTrigger className="rounded-xl bg-card border-border">
                  <SelectValue placeholder="Class" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Class 8">Class 8</SelectItem>
                  <SelectItem value="Class 9">Class 9</SelectItem>
                  <SelectItem value="Class 10">Class 10</SelectItem>
                  <SelectItem value="Class 11">Class 11</SelectItem>
                  <SelectItem value="Class 12">Class 12</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Section</Label>
              <Select
                value={formData.section}
                onValueChange={(val) => setFormData({ ...formData, section: val || 'A' })}
              >
                <SelectTrigger className="rounded-xl bg-card border-border">
                  <SelectValue placeholder="Section" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="A">A</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Fee Status</Label>
              <Select
                value={formData.feeStatus}
                onValueChange={(val: any) => setFormData({ ...formData, feeStatus: val || 'Pending' })}
              >
                <SelectTrigger className="rounded-xl bg-card border-border">
                  <SelectValue placeholder="Fee Status" />
                </SelectTrigger>
                <SelectContent className="bg-card border-border">
                  <SelectItem value="Paid">Paid</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Overdue">Overdue</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Parent Name</Label>
              <Input
                required
                value={formData.parentName}
                onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                placeholder="Parent/Guardian Name"
                className="rounded-xl bg-surface border-border"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-semibold">Parent Phone</Label>
              <Input
                required
                value={formData.parentPhone}
                onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                placeholder="Contact Phone"
                className="rounded-xl bg-surface border-border"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-sm font-semibold">Residential Address</Label>
            <Input
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              placeholder="Full address details"
              className="rounded-xl bg-surface border-border"
            />
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t border-border">
            <Button type="button" variant="outline" onClick={() => setIsFormOpen(false)} className="rounded-xl border-border text-foreground hover:bg-muted">
              Cancel
            </Button>
            <Button type="submit" className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/95">
              {editingStudent ? "Save Changes" : "Submit Registration"}
            </Button>
          </div>
        </form>
      </FormModal>

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={handleConfirmDelete}
        title="Delete Student Record"
        description="Are you absolutely sure you want to delete this student? This action cannot be undone."
        confirmText="Delete Record"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  );
};
export default StudentList;
