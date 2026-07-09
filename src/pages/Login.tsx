import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles, Shield, Mail, Lock } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@edusaas.com');
  const [password, setPassword] = useState('password');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('super')) {
      navigate('/super-admin');
    } else {
      navigate('/admin');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="w-full max-w-md space-y-8">
        <div className="flex flex-col items-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold tracking-tight text-foreground">
            Welcome to EduSaaS
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Manage your educational institution effortlessly
          </p>
        </div>

        <Card className="border border-border bg-card shadow-lg rounded-2xl overflow-hidden">
          <CardHeader className="space-y-1 pb-4">
            <CardTitle className="text-xl font-bold text-foreground">Sign in</CardTitle>
            <CardDescription className="text-sm text-muted-foreground">
              Enter your credentials to access your dashboard
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-semibold text-foreground">Email address</Label>
                <div className="relative">
                  <Mail className="absolute top-2.5 left-3 h-4.5 w-4.5 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 rounded-xl bg-surface border-border focus-visible:ring-1"
                    placeholder="name@institution.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password" className="text-sm font-semibold text-foreground">Password</Label>
                </div>
                <div className="relative">
                  <Lock className="absolute top-2.5 left-3 h-4.5 w-4.5 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 rounded-xl bg-surface border-border focus-visible:ring-1"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              {/* Demo Help Banner */}
              <div className="rounded-xl bg-primary/5 p-3.5 border border-primary/10 space-y-1">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary shrink-0" />
                  <span className="text-xs font-bold text-primary">Demo Accounts:</span>
                </div>
                <p className="text-[11px] text-muted-foreground">
                  • <strong>School Admin:</strong> admin@edusaas.com
                </p>
                <p className="text-[11px] text-muted-foreground">
                  • <strong>Super Admin:</strong> superadmin@edusaas.com
                </p>
              </div>
            </CardContent>
            <CardFooter className="pt-2 pb-6">
              <Button type="submit" className="w-full h-11 rounded-xl text-sm font-bold bg-primary text-primary-foreground hover:bg-primary/95 transition-all">
                Sign in to Dashboard
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
};
export default Login;
