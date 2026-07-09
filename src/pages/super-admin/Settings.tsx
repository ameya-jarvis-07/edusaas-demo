import React, { useState } from 'react';
import { Save, ShieldAlert, Sparkles, CheckCircle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const SuperAdminSettings: React.FC = () => {
  const [alertMsg, setAlertMsg] = useState<string | null>(null);

  const triggerAlert = (msg: string) => {
    setAlertMsg(msg);
    setTimeout(() => setAlertMsg(null), 3000);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    triggerAlert("Global SaaS configuration rules updated.");
  };

  return (
    <div className="space-y-6">
      {alertMsg && (
        <div className="fixed bottom-4 right-4 z-50 bg-primary text-primary-foreground font-bold px-4 py-3 rounded-xl shadow-lg border border-primary/20 flex items-center gap-2">
          <CheckCircle className="h-4.5 w-4.5" />
          <span className="text-xs">{alertMsg}</span>
        </div>
      )}

      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">SaaS Platform Settings</h1>
        <p className="text-sm text-muted-foreground">Configure global payment integrations, subscription options, and system thresholds.</p>
      </div>

      <Card className="border border-border bg-card shadow-sm rounded-xl overflow-hidden">
        <CardHeader className="border-b border-border">
          <CardTitle className="text-base font-bold text-foreground">Global Operations Rules</CardTitle>
          <CardDescription className="text-xs">Adjust core properties of the multi-tenant SaaS cluster.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSave}>
          <CardContent className="p-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">SaaS Portal Domain</Label>
                <Input defaultValue="portal.edusaas.com" className="rounded-xl bg-surface border-border" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Support Contact Email</Label>
                <Input defaultValue="ops@edusaas.com" className="rounded-xl bg-surface border-border" />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Trial Period (Days)</Label>
                <Input type="number" defaultValue="14" className="rounded-xl bg-surface border-border" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm font-semibold text-foreground">Payment Grace Period (Days)</Label>
                <Input type="number" defaultValue="7" className="rounded-xl bg-surface border-border" />
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 border-t border-border px-6 py-4 flex justify-end">
            <Button type="submit" className="rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold flex items-center gap-1.5">
              <Save className="h-4 w-4" />
              Save SaaS Config
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
};
export default SuperAdminSettings;
