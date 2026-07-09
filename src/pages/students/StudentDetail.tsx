import React from 'react';
import { useParams, useNavigate } from 'react-router';
import { ArrowLeft, User, Phone, Mail, MapPin, Calendar, FileText, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { mockStudents } from '../../data/students';
import { mockStudentAttendanceHistory } from '../../data/attendance';
import { mockFees } from '../../data/fees';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export const StudentDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const student = mockStudents.find(s => s.id === id);

  if (!student) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-4">
        <h2 className="text-xl font-bold text-foreground">Student Not Found</h2>
        <p className="text-muted-foreground">The student ID does not match any existing records.</p>
        <Button onClick={() => navigate('/students')} className="rounded-xl">
          Back to Student List
        </Button>
      </div>
    );
  }

  // Filter student-specific fees
  const studentFees = mockFees.filter(f => f.studentId === student.id);
  const totalPaid = studentFees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);
  const totalPending = studentFees.filter(f => f.status === 'Pending' || f.status === 'Overdue').reduce((sum, f) => sum + f.amount, 0);

  return (
    <div className="space-y-6">
      {/* Back button & Action Header */}
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          size="icon"
          onClick={() => navigate('/students')}
          className="rounded-xl border-border hover:bg-muted text-foreground"
        >
          <ArrowLeft className="h-4.5 w-4.5" />
        </Button>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-extrabold tracking-tight text-foreground">{student.name}</h1>
            <Badge
              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                student.feeStatus === 'Paid' ? 'bg-success/15 text-success hover:bg-success/20' :
                student.feeStatus === 'Pending' ? 'bg-warning/15 text-warning hover:bg-warning/20' :
                'bg-destructive/15 text-destructive hover:bg-destructive/20'
              }`}
            >
              Fee: {student.feeStatus}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">Student ID: {student.id} | {student.class} - {student.section}</p>
        </div>
      </div>

      {/* Main Tabs Container */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="bg-muted border border-border p-1 rounded-xl mb-6">
          <TabsTrigger value="overview" className="rounded-lg text-sm font-semibold">Personal Info</TabsTrigger>
          <TabsTrigger value="fees" className="rounded-lg text-sm font-semibold">Fee Records</TabsTrigger>
          <TabsTrigger value="attendance" className="rounded-lg text-sm font-semibold">Attendance</TabsTrigger>
          <TabsTrigger value="documents" className="rounded-lg text-sm font-semibold">Documents</TabsTrigger>
        </TabsList>

        {/* Tab 1: Personal Info */}
        <TabsContent value="overview">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Student Info Card */}
            <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-base font-bold text-foreground">Student Profile</CardTitle>
                <CardDescription className="text-xs">General registration and personal details</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Full Name</p>
                    <p className="text-sm font-semibold text-foreground">{student.name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email Address</p>
                    <p className="text-sm font-semibold text-foreground">{student.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Calendar className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Enrollment Date</p>
                    <p className="text-sm font-semibold text-foreground">{student.enrollDate}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Home Address</p>
                    <p className="text-sm font-semibold text-foreground">{student.address}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Parent Info Card */}
            <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
              <CardHeader className="border-b border-border">
                <CardTitle className="text-base font-bold text-foreground">Parent/Guardian Info</CardTitle>
                <CardDescription className="text-xs">Primary contact information for communications</CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <User className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Guardian Name</p>
                    <p className="text-sm font-semibold text-foreground">{student.parentName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Phone className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Contact Phone</p>
                    <p className="text-sm font-semibold text-foreground">{student.parentPhone}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 2: Fees summary */}
        <TabsContent value="fees">
          <div className="space-y-6">
            {/* Fee quick stats */}
            <div className="grid gap-6 sm:grid-cols-2">
              <Card className="border border-border bg-card p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">Total Fees Paid</p>
                  <h3 className="text-2xl font-extrabold text-success mt-1">${totalPaid.toLocaleString()}</h3>
                </div>
                <CheckCircle2 className="h-10 w-10 text-success/20" />
              </Card>
              <Card className="border border-border bg-card p-6 rounded-xl flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">Total Fees Pending</p>
                  <h3 className="text-2xl font-extrabold text-warning mt-1">${totalPending.toLocaleString()}</h3>
                </div>
                <Clock className="h-10 w-10 text-warning/20" />
              </Card>
            </div>

            {/* Fees Table */}
            <Card className="border border-border bg-card rounded-xl overflow-hidden">
              <CardHeader className="border-b border-border pb-4">
                <CardTitle className="text-base font-bold text-foreground">Invoicing History</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/50 border-b border-border h-11">
                      <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Invoice ID</th>
                      <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Type</th>
                      <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Amount</th>
                      <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Due Date</th>
                      <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentFees.length > 0 ? (
                      studentFees.map(fee => (
                        <tr key={fee.id} className="border-b border-border h-14 hover:bg-muted/10">
                          <td className="px-6 text-sm font-semibold text-primary">{fee.id}</td>
                          <td className="px-6 text-sm text-foreground">{fee.type}</td>
                          <td className="px-6 text-sm text-foreground">${fee.amount.toLocaleString()}</td>
                          <td className="px-6 text-sm text-muted-foreground">{fee.dueDate}</td>
                          <td className="px-6">
                            <Badge
                              className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                                fee.status === 'Paid' ? 'bg-success/15 text-success' :
                                fee.status === 'Pending' ? 'bg-warning/15 text-warning' : 'bg-destructive/15 text-destructive'
                              }`}
                            >
                              {fee.status}
                            </Badge>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={5} className="text-center py-6 text-sm text-muted-foreground">No invoices logged for this student.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 3: Attendance */}
        <TabsContent value="attendance">
          <div className="grid gap-6 md:grid-cols-3">
            <Card className="md:col-span-2 border border-border bg-card shadow-sm rounded-xl overflow-hidden p-6">
              <h3 className="text-base font-bold text-foreground mb-4">Attendance History %</h3>
              <div className="h-[280px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={mockStudentAttendanceHistory} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} domain={[60, 100]} />
                    <Tooltip contentStyle={{ background: '#fff', border: '1px solid #e2e8f0', borderRadius: '12px' }} />
                    <Line type="monotone" dataKey="attendance" name="Attendance %" stroke="#4f46e5" strokeWidth={3} dot={{ r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="border border-border bg-card p-6 rounded-xl flex flex-col justify-center items-center text-center gap-3">
              <h4 className="text-sm font-semibold text-muted-foreground">Average Attendance</h4>
              <div className="text-5xl font-extrabold text-primary">{student.attendance}%</div>
              <p className="text-xs text-muted-foreground max-w-[200px]">
                {student.attendance >= 90 ? "Excellent standing. Exceeds standard requirement." :
                 student.attendance >= 75 ? "Warning. Attendance is close to minimum standard." :
                 "Critically low. Immediate attention required."}
              </p>
            </Card>
          </div>
        </TabsContent>

        {/* Tab 4: Documents */}
        <TabsContent value="documents">
          <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-base font-bold text-foreground">Uploaded Documents</CardTitle>
              <CardDescription className="text-xs">Access student documents or admission materials</CardDescription>
            </CardHeader>
            <CardContent className="p-0 divide-y divide-border">
              {student.documents.map((doc, idx) => (
                <div key={idx} className="flex items-center justify-between px-6 py-4 hover:bg-muted/10 transition-colors">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <FileText className="h-4.5 w-4.5" />
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-foreground">{doc}</span>
                      <p className="text-[10px] text-muted-foreground mt-0.5">Verified Document (PDF)</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-lg text-xs border-border">
                    Download
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default StudentDetail;
