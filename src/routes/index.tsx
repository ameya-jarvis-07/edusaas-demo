import React from 'react';
import { Routes, Route, Navigate } from 'react-router';

// Layout
import { DashboardLayout } from '../components/layout/DashboardLayout';

// Pages
import { Login } from '../pages/Login';
import { SuperAdminDashboard } from '../pages/super-admin/Dashboard';
import { SuperAdminInstitutions } from '../pages/super-admin/Institutions';
import { SuperAdminSubscriptions } from '../pages/super-admin/Subscriptions';
import { SuperAdminReports } from '../pages/super-admin/Reports';
import { SuperAdminSettings } from '../pages/super-admin/Settings';

import { AdminDashboard } from '../pages/admin/Dashboard';
import { StudentList } from '../pages/students/StudentList';
import { StudentDetail } from '../pages/students/StudentDetail';
import { Fees } from '../pages/fees/Fees';
import { StaffList } from '../pages/staff/StaffList';
import { Leaves } from '../pages/leaves/Leaves';
import { Salary } from '../pages/salary/Salary';
import { Reports } from '../pages/reports/Reports';
import { Settings } from '../pages/settings/Settings';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Auth */}
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />

      {/* Super Admin Dashboard Portal */}
      <Route
        path="/super-admin"
        element={
          <DashboardLayout>
            <SuperAdminDashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/super-admin/institutions"
        element={
          <DashboardLayout>
            <SuperAdminInstitutions />
          </DashboardLayout>
        }
      />
      <Route
        path="/super-admin/subscriptions"
        element={
          <DashboardLayout>
            <SuperAdminSubscriptions />
          </DashboardLayout>
        }
      />
      <Route
        path="/super-admin/reports"
        element={
          <DashboardLayout>
            <SuperAdminReports />
          </DashboardLayout>
        }
      />
      <Route
        path="/super-admin/settings"
        element={
          <DashboardLayout>
            <SuperAdminSettings />
          </DashboardLayout>
        }
      />

      {/* School Admin Dashboard Portal */}
      <Route
        path="/admin"
        element={
          <DashboardLayout>
            <AdminDashboard />
          </DashboardLayout>
        }
      />
      <Route
        path="/students"
        element={
          <DashboardLayout>
            <StudentList />
          </DashboardLayout>
        }
      />
      <Route
        path="/students/:id"
        element={
          <DashboardLayout>
            <StudentDetail />
          </DashboardLayout>
        }
      />
      <Route
        path="/fees"
        element={
          <DashboardLayout>
            <Fees />
          </DashboardLayout>
        }
      />
      <Route
        path="/staff"
        element={
          <DashboardLayout>
            <StaffList />
          </DashboardLayout>
        }
      />
      <Route
        path="/leaves"
        element={
          <DashboardLayout>
            <Leaves />
          </DashboardLayout>
        }
      />
      <Route
        path="/salary"
        element={
          <DashboardLayout>
            <Salary />
          </DashboardLayout>
        }
      />
      <Route
        path="/reports"
        element={
          <DashboardLayout>
            <Reports />
          </DashboardLayout>
        }
      />
      <Route
        path="/settings"
        element={
          <DashboardLayout>
            <Settings />
          </DashboardLayout>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};
export default AppRoutes;
