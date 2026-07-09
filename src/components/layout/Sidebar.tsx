import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  Settings,
  BarChart3,
  Building2,
  CalendarDays,
  FileSpreadsheet,
  ChevronLeft,
  ChevronRight,
  LogOut,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Determine if we are in Super Admin view or regular Institution Admin view
  const isSuperAdmin = location.pathname.startsWith('/super-admin');

  const superAdminItems = [
    { name: "Dashboard", href: "/super-admin", icon: LayoutDashboard },
    { name: "Institutions", href: "/super-admin/institutions", icon: Building2 },
    { name: "Subscriptions", href: "/super-admin/subscriptions", icon: CreditCard },
    { name: "Reports", href: "/super-admin/reports", icon: BarChart3 },
    { name: "Settings", href: "/super-admin/settings", icon: Settings },
  ];

  const adminItems = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Students", href: "/students", icon: Users },
    { name: "Fees", href: "/fees", icon: CreditCard },
    { name: "Staff", href: "/staff", icon: Users },
    { name: "Leaves", href: "/leaves", icon: CalendarDays },
    { name: "Salary", href: "/salary", icon: FileSpreadsheet },
    { name: "Reports", href: "/reports", icon: BarChart3 },
    { name: "Settings", href: "/settings", icon: Settings },
  ];

  const menuItems = isSuperAdmin ? superAdminItems : adminItems;

  const handleRoleToggle = () => {
    if (isSuperAdmin) {
      navigate('/admin');
    } else {
      navigate('/super-admin');
    }
  };

  return (
    <aside
      className={`fixed top-0 bottom-0 left-0 z-40 flex flex-col bg-card border-r border-sidebar-border transition-all duration-300 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-6 border-b border-sidebar-border">
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/30">
            <Sparkles className="h-5 w-5" />
          </div>
          {!collapsed && (
            <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-primary to-indigo-500 bg-clip-text text-transparent">
              EduSaaS
            </span>
          )}
        </div>
        {!collapsed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(true)}
            className="hidden md:flex h-8 w-8 text-muted-foreground hover:bg-sidebar-accent rounded-lg"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
        )}
        {collapsed && (
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setCollapsed(false)}
            className="hidden md:flex h-8 w-8 text-muted-foreground hover:bg-sidebar-accent mx-auto rounded-lg"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Navigation items */}
      <nav className="flex-1 space-y-1.5 px-4 py-6 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.name}
              to={item.href}
              end={item.href === '/super-admin' || item.href === '/admin'}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground shadow-sm shadow-primary/20'
                    : 'text-muted-foreground hover:bg-sidebar-accent hover:text-foreground'
                }`
              }
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </nav>

      {/* Role Toggle & Footer Info */}
      <div className="p-4 border-t border-sidebar-border space-y-3">
        {/* Switch Role Quick Button */}
        <Button
          onClick={handleRoleToggle}
          variant="outline"
          className={`w-full flex items-center justify-center gap-2 rounded-xl text-xs font-semibold py-2.5 px-3 border-dashed border-border hover:bg-muted ${
            collapsed ? 'h-10 w-10 px-0 rounded-xl' : ''
          }`}
        >
          <ShieldCheck className="h-4 w-4 text-primary shrink-0" />
          {!collapsed && (
            <span className="truncate">
              Switch to {isSuperAdmin ? 'School Admin' : 'Super Admin'}
            </span>
          )}
        </Button>

        <Separator className="bg-sidebar-border" />

        {/* Logout Link */}
        <NavLink
          to="/login"
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-destructive hover:bg-destructive/10 transition-all"
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span>Logout</span>}
        </NavLink>
      </div>
    </aside>
  );
};
