import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: string;
  trend?: 'up' | 'down' | 'neutral';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  trend = 'neutral'
}) => {
  return (
    <Card className="overflow-hidden border border-border bg-card shadow-sm transition-all hover:shadow-md duration-300 rounded-xl">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            {icon}
          </div>
        </div>
        <div className="mt-4">
          <h3 className="text-2xl font-bold tracking-tight text-foreground">{value}</h3>
          {change && (
            <div className="mt-2 flex items-center gap-1">
              {trend === 'up' && (
                <span className="flex items-center text-xs font-medium text-success">
                  <ArrowUpRight className="mr-0.5 h-3.5 w-3.5" />
                  {change}
                </span>
              )}
              {trend === 'down' && (
                <span className="flex items-center text-xs font-medium text-destructive">
                  <ArrowDownRight className="mr-0.5 h-3.5 w-3.5" />
                  {change}
                </span>
              )}
              {trend === 'neutral' && (
                <span className="text-xs font-medium text-muted-foreground">
                  {change}
                </span>
              )}
              <span className="text-xs text-muted-foreground">vs last month</span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
