# Student Management SaaS — Frontend Demo

A high-fidelity, responsive React frontend demonstration of a modern Multi-Tenant Student Management SaaS.

This demo runs entirely in the browser using client-side routing, local component state persistence, and mock JSON data models.

---

## Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) + [Vite 8](https://vite.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/) (based on Base UI primitive components)
- **Routing**: [React Router v8](https://reactrouter.com/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## Folder Structure

```text
src/
├── assets/             # Images and design resources
├── components/         # Modular layout and reusable items
│   ├── layout/         # Sidebar, Header, DashboardLayout
│   ├── shared/         # Reusable StatCard, DataTable, SearchBar, Pagination, ChartCard, Breadcrumbs, Modals
│   └── ui/             # shadcn/ui components (card, input, table, badge, avatar, dialog, select, sheet)
├── data/               # Simulated JSON data arrays (20-30 records each)
│   ├── students.ts
│   ├── staff.ts
│   ├── fees.ts
│   ├── institutions.ts
│   ├── leaves.ts
│   ├── salary.ts
│   ├── attendance.ts
│   ├── notifications.ts
│   └── reports.ts
├── pages/              # Router views and layout panels
│   ├── Login.tsx       # Auth portal mock
│   ├── admin/          # School Admin Dashboard
│   ├── super-admin/    # SaaS Super Admin views
│   ├── students/       # Students listing & profile details
│   ├── fees/           # Invoicing and payment loggers
│   ├── staff/          # Employees & Faculty listings
│   ├── leaves/         # Leave approval workflows
│   ├── salary/         # Payroll disbursements
│   ├── reports/        # Full analytics dashboards
│   └── settings/       # Global school setup rules
├── routes/             # Client-side router declarations
├── types/              # TypeScript global Interfaces
├── App.tsx             # Application wrapper
├── main.tsx            # Main Entry Point
└── index.css           # Global custom theme rules
```

---

## Installation & Running

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

---

## Available Pages & Routing

| Path | Description | Access Role |
|------|-------------|-------------|
| `/login` | Auth gateway with prefilled test accounts | Guest |
| `/super-admin` | Multi-Tenant Platform Statistics | Super Admin |
| `/super-admin/institutions` | Directory of registered school chains | Super Admin |
| `/super-admin/subscriptions` | Commercial tier config and SaaS billing rates | Super Admin |
| `/super-admin/reports` | Platform-wide financial reporting metrics | Super Admin |
| `/super-admin/settings` | SaaS operations configurations parameters | Super Admin |
| `/admin` | Main operational stats, fee alerts, attendance charts | School Admin |
| `/students` | Filterable list, search, pagination, student registration | School Admin |
| `/students/:id` | Full Profile: parent info, invoice logs, attendance line graphs, docs | School Admin |
| `/fees` | Fee dashboard, billing logs, reminders dispatch trigger, receipts | School Admin |
| `/staff` | Faculty directory, profile registers, designation setup | School Admin |
| `/leaves` | Leave requests overview, interactive approval/rejection | School Admin |
| `/salary` | Compensations tracker, monthly payroll disbursement records | School Admin |
| `/reports` | Combined charts for demographics, departments, invoicing MRR | School Admin |
| `/settings` | Profiles setup, portal user permissions, notification alerts, branding logo uploads | School Admin |

---

## Demo Limitations

1. **State Persistence**: State is maintained in React local memory. Refreshing the browser will revert all added, edited, or deleted records to the default mock dataset.
2. **Authentication**: No token validation or cookie management. Inputting any email containing `"super"` routes to the Super Admin portal, and anything else routes to the School Admin portal.
3. **File Uploads**: Logo upload inputs in branding settings are simulated; they trigger success alerts without saving to disks.
4. **Emails/SMS**: Reminders and alerts actions display a browser notification but do not send physical emails.

---

## Future Backend Integration Plan

To expand this demo into a full production application, the following backend development layers are recommended:

1. **Authentication Layer**:
   - Integrate standard JWT authentication with roles and permission guards using **Firebase Auth**, **Auth0**, or a custom server using **NestJS/Express** with database integrations.
2. **Database Schema**:
   - Utilize a multi-tenant database strategy (e.g. Row-Level Security in **Supabase/PostgreSQL** or separate databases for each tenant ID).
   - Create relations for: `Tenant (Institution)` $\rightarrow$ `User` $\rightarrow$ `Student` / `Staff` $\rightarrow$ `FeeInvoice`.
3. **API Integration & State Management**:
   - Replace local react state with REST APIs or GraphQL endpoints.
   - Use data-fetching libraries like **React Query (TanStack Query)** to handle caching, updates, background syncing, and automatic request re-tries.
4. **Third-Party Service Integrations**:
   - **Stripe**: Handle platform subscriptions for Super Admins and student payment gateways for School Admins.
   - **Twilio / SendGrid**: Automate SMS and email reminders for overdue fees or approved leave notifications.
   - **AWS S3**: Store official student credentials, transcripts, and institution logos.
