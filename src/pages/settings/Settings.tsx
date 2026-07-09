import React, { useState } from 'react';
import { Save, Upload, UserPlus, Trash, Shield, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

export const Settings: React.FC = () => {
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  // Institution settings state
  const [instDetails, setInstDetails] = useState({
    name: 'Greenwood International School',
    email: 'contact@greenwood.edu',
    phone: '+91 98765 12345',
    address: '12, MG Road, Bengaluru, India',
    currency: 'USD ($)'
  });

  // Mock Users state
  const [users, setUsers] = useState([
    { id: 1, name: 'Sarah Jenkins', email: 'sarah.j@greenwood.edu', role: 'Super Admin' },
    { id: 2, name: 'Ramesh Chandra', email: 'ramesh.c@greenwood.edu', role: 'Principal' },
    { id: 3, name: 'Geeta Phogat', email: 'geeta.p@greenwood.edu', role: 'Accountant' }
  ]);

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleInstSave = (e: React.FormEvent) => {
    e.preventDefault();
    triggerAlert("Institution configurations successfully saved.");
  };

  return (
    <div className="space-y-6">
      {/* Alert toast */}
      {alertMsg && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground font-bold px-4 py-3 rounded-xl shadow-lg border border-primary/20 flex items-center gap-2">
          <CheckCircle className="h-4.5 w-4.5" />
          <span className="text-xs">{alertMsg}</span>
        </div>
      )}

      {/* Page Header */}
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">Global Settings</h1>
        <p className="text-sm text-muted-foreground">Manage school profile configurations, staff portal accounts, and custom notifications alerts.</p>
      </div>

      <Tabs defaultValue="institution" className="w-full">
        <TabsList className="bg-muted border border-border p-1 rounded-xl mb-6">
          <TabsTrigger value="institution" className="rounded-lg text-sm font-semibold">Institution Profile</TabsTrigger>
          <TabsTrigger value="users" className="rounded-lg text-sm font-semibold">User Roles</TabsTrigger>
          <TabsTrigger value="notifications" className="rounded-lg text-sm font-semibold">Notifications</TabsTrigger>
          <TabsTrigger value="branding" className="rounded-lg text-sm font-semibold">Branding</TabsTrigger>
        </TabsList>

        {/* Tab 1: Institution Details */}
        <TabsContent value="institution">
          <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-base font-bold text-foreground">School Details</CardTitle>
              <CardDescription className="text-xs">Update institutional profiles for templates and invoice headers.</CardDescription>
            </CardHeader>
            <form onSubmit={handleInstSave}>
              <CardContent className="p-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Institution Name</Label>
                    <Input
                      required
                      value={instDetails.name}
                      onChange={(e) => setInstDetails({ ...instDetails, name: e.target.value })}
                      className="rounded-xl bg-surface border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Official Email</Label>
                    <Input
                      type="email"
                      required
                      value={instDetails.email}
                      onChange={(e) => setInstDetails({ ...instDetails, email: e.target.value })}
                      className="rounded-xl bg-surface border-border"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Contact Phone</Label>
                    <Input
                      required
                      value={instDetails.phone}
                      onChange={(e) => setInstDetails({ ...instDetails, phone: e.target.value })}
                      className="rounded-xl bg-surface border-border"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-semibold text-foreground">Default Accounting Currency</Label>
                    <Input
                      required
                      value={instDetails.currency}
                      onChange={(e) => setInstDetails({ ...instDetails, currency: e.target.value })}
                      className="rounded-xl bg-surface border-border"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-foreground">Mailing Address</Label>
                  <Input
                    required
                    value={instDetails.address}
                    onChange={(e) => setInstDetails({ ...instDetails, address: e.target.value })}
                    className="rounded-xl bg-surface border-border"
                  />
                </div>
              </CardContent>
              <CardFooter className="bg-muted/50 border-t border-border px-6 py-4 flex justify-end">
                <Button type="submit" className="rounded-xl flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold">
                  <Save className="h-4 w-4" />
                  Save Profiles
                </Button>
              </CardFooter>
            </form>
          </Card>
        </TabsContent>

        {/* Tab 2: Users Management */}
        <TabsContent value="users">
          <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="border-b border-border flex flex-row items-center justify-between pb-4">
              <div>
                <CardTitle className="text-base font-bold text-foreground">User Portal Accounts</CardTitle>
                <CardDescription className="text-xs">Manage administrative access accounts</CardDescription>
              </div>
              <Button size="sm" className="rounded-lg flex items-center gap-1.5" onClick={() => triggerAlert("Sign up flow simulated.")}>
                <UserPlus className="h-4 w-4" />
                Add User
              </Button>
            </CardHeader>
            <CardContent className="p-0">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-muted/50 border-b border-border h-11">
                    <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">User Name</th>
                    <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Email</th>
                    <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Role</th>
                    <th className="px-6 text-xs font-semibold uppercase text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(user => (
                    <tr key={user.id} className="border-b border-border h-14 hover:bg-muted/10">
                      <td className="px-6 text-sm font-semibold text-foreground">{user.name}</td>
                      <td className="px-6 text-sm text-muted-foreground">{user.email}</td>
                      <td className="px-6">
                        <Badge className="bg-primary/10 text-primary rounded-md font-semibold border-none hover:bg-primary/15">{user.role}</Badge>
                      </td>
                      <td className="px-6">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => triggerAlert(`Delete simulated for ${user.name}`)}
                          className="h-8.5 w-8.5 rounded-lg text-destructive hover:bg-destructive/10"
                        >
                          <Trash className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Tab 3: Notifications settings */}
        <TabsContent value="notifications">
          <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-base font-bold text-foreground">Email Alert Configs</CardTitle>
              <CardDescription className="text-xs">Toggle what notifications to dispatch to parents/staff.</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <span className="text-sm font-bold text-foreground">Fee Pending Reminders</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Send bulk reminders to parents whose invoice is near due date.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
              </div>
              <div className="flex items-center justify-between py-3 border-b border-border">
                <div>
                  <span className="text-sm font-bold text-foreground">Staff Leave Alerts</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Alert HODs immediately when a leave request is received.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
              </div>
              <div className="flex items-center justify-between py-3">
                <div>
                  <span className="text-sm font-bold text-foreground">Low Attendance Notifications</span>
                  <p className="text-xs text-muted-foreground mt-0.5">Dispatch notification when student attendance drops below 75% limit.</p>
                </div>
                <input type="checkbox" defaultChecked className="h-5 w-5 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer" />
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 border-t border-border px-6 py-4 flex justify-end">
              <Button onClick={() => triggerAlert("Notification rules updated.")} className="rounded-xl bg-primary text-primary-foreground font-semibold hover:bg-primary/90">
                Save Configs
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Tab 4: Branding */}
        <TabsContent value="branding">
          <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-base font-bold text-foreground">Custom Logo & Styling</CardTitle>
              <CardDescription className="text-xs">Upload school emblem and set email header styles</CardDescription>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              <div className="flex items-center gap-6">
                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-muted border-2 border-dashed border-border text-muted-foreground">
                  <Upload className="h-8 w-8" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-sm font-bold text-foreground">Upload School Logo</h4>
                  <p className="text-xs text-muted-foreground max-w-sm">
                    Recommended dimensions 512x512px. PNG or SVG only. Max size 2MB.
                  </p>
                  <Button variant="outline" size="sm" className="rounded-lg border-border hover:bg-muted text-foreground" onClick={() => triggerAlert("Upload dialog simulated.")}>
                    Browse Files
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
export default Settings;
