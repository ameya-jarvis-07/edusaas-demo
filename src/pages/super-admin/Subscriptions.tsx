import React from 'react';
import { CreditCard, CheckCircle, Zap, ShieldCheck } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export const SuperAdminSubscriptions: React.FC = () => {
  const plans = [
    {
      name: "Basic Plan",
      price: "$199/mo",
      desc: "Perfect for small preschools and coaching centers.",
      icon: <Zap className="h-5 w-5 text-warning" />,
      features: ["Up to 200 Students", "Up to 15 Staff", "Standard Attendance logs", "Basic reports"]
    },
    {
      name: "Professional Plan",
      price: "$499/mo",
      desc: "Best for medium size schools and institutes.",
      icon: <CheckCircle className="h-5 w-5 text-success" />,
      features: ["Up to 1000 Students", "Up to 75 Staff", "Leave management module", "Salary & Payroll logs", "Email support"]
    },
    {
      name: "Enterprise Plan",
      price: "$999/mo",
      desc: "Full suite for large school networks and universities.",
      icon: <ShieldCheck className="h-5 w-5 text-primary" />,
      features: ["Unlimited Students", "Unlimited Staff", "Custom branding support", "Dedicated account manager", "Advanced Analytics", "24/7 Phone support"]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-3xl font-extrabold tracking-tight text-foreground">SaaS Subscription Plans</h1>
        <p className="text-sm text-muted-foreground">Manage active commercial plans, tiers, prices, and features available to school tenants.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {plans.map((plan, idx) => (
          <Card key={idx} className="border border-border bg-card shadow-sm rounded-xl overflow-hidden flex flex-col justify-between">
            <CardHeader className="border-b border-border pb-6">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-muted-foreground">{plan.name}</span>
                <div className="h-9 w-9 rounded-lg bg-muted flex items-center justify-center">
                  {plan.icon}
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-foreground mt-4">{plan.price}</h2>
              <CardDescription className="text-xs mt-2">{plan.desc}</CardDescription>
            </CardHeader>
            <CardContent className="p-6 flex-1">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider mb-4">Included Features</h4>
              <ul className="space-y-3">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-2.5 text-xs text-muted-foreground">
                    <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="bg-muted/30 border-t border-border px-6 py-4">
              <Button className="w-full rounded-xl bg-primary hover:bg-primary/95 text-primary-foreground text-xs font-bold">
                Edit Plan Structure
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
export default SuperAdminSubscriptions;
