import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { Bell, Search, User, LogOut, Menu } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { mockNotifications } from '../../data/notifications';
import { Breadcrumb } from '../shared/Breadcrumb';

interface HeaderProps {
  onMenuToggle?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [notifications, setNotifications] = useState(mockNotifications);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  // Dynamically build breadcrumbs based on route
  const getBreadcrumbs = () => {
    const paths = location.pathname.split('/').filter(Boolean);
    return paths.map((path, index) => {
      const href = '/' + paths.slice(0, index + 1).join('/');
      let label = path.charAt(0).toUpperCase() + path.slice(1);
      
      // Special mappings for prettier names
      if (label === 'Super-admin') label = 'Super Admin';
      if (label === 'Admin') label = 'Institution Admin';
      
      return { label, href };
    });
  };

  const breadcrumbItems = getBreadcrumbs();

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card px-6">
      {/* Left side: Hamburger menu for mobile & Breadcrumbs */}
      <div className="flex items-center gap-4">
        {onMenuToggle && (
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuToggle}
            className="md:hidden h-9 w-9 rounded-lg border-border text-foreground hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </Button>
        )}
        <div className="hidden sm:block">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Right side: Global search, notifications, profile */}
      <div className="flex items-center gap-4">
        {/* Global Search Bar */}
        <div className="relative hidden md:block w-64">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Global search..."
            className="pl-9 h-9 w-full bg-surface border-border rounded-xl focus-visible:ring-1"
          />
        </div>

        {/* Notifications Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="relative h-9 w-9 rounded-xl hover:bg-muted inline-flex items-center justify-center cursor-pointer">
            <Bell className="h-5 w-5 text-muted-foreground" />
            {unreadCount > 0 && (
              <Badge className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-destructive p-0 text-[10px] font-bold text-destructive-foreground border border-background">
                {unreadCount}
              </Badge>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 rounded-2xl bg-card border-border p-2">
            <div className="flex items-center justify-between px-3 py-2">
              <span className="text-sm font-semibold text-foreground">Notifications</span>
              {unreadCount > 0 && (
                <Button
                  variant="ghost"
                  onClick={handleMarkAllRead}
                  className="h-auto p-0 text-xs font-medium text-primary hover:bg-transparent"
                >
                  Mark all read
                </Button>
              )}
            </div>
            <DropdownMenuSeparator className="bg-border mx-1" />
            <div className="max-h-[300px] overflow-y-auto py-1 space-y-1">
              {notifications.slice(0, 5).map((notif) => (
                <div
                  key={notif.id}
                  className={`flex flex-col gap-1 p-2.5 rounded-xl transition-colors hover:bg-muted ${
                    !notif.read ? 'bg-primary/5' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-foreground">{notif.title}</span>
                    <span className="text-[10px] text-muted-foreground">{notif.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{notif.message}</p>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="relative h-9 w-9 rounded-full inline-flex items-center justify-center cursor-pointer">
            <Avatar className="h-9 w-9 border border-border shadow-sm">
              <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80" alt="Avatar" />
              <AvatarFallback><User className="h-4 w-4" /></AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 rounded-2xl bg-card border-border p-2">
            <DropdownMenuLabel className="px-3 py-2 flex flex-col">
              <span className="text-sm font-semibold text-foreground">Sarah Jenkins</span>
              <span className="text-xs text-muted-foreground">Admin Coordinator</span>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />
            <DropdownMenuItem
              onClick={() => navigate(location.pathname.startsWith('/super-admin') ? '/super-admin/settings' : '/settings')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-foreground cursor-pointer focus:bg-muted"
            >
              Account Settings
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => navigate('/login')}
              className="rounded-xl px-3 py-2 text-sm font-medium text-destructive cursor-pointer focus:bg-destructive/10 flex items-center justify-between"
            >
              Log out
              <LogOut className="h-4 w-4" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};
