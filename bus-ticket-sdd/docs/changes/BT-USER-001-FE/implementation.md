# BT-USER-001-FE Frontend User Management

## Overview
Implemented full user management module for ADMIN users, including CRUD operations, role management, driver linking, and customer booking history.

## Pages
- `UserManagementPage.jsx`: List, filter, and navigate to user actions.
- `CreateUserPage.jsx`: Form for creating new users.
- `EditUserPage.jsx`: Form for editing existing users, status toggle, password reset.
- `UserDetailPage.jsx`: Detailed view with booking history and driver link.

## Components
- `UserTable.jsx`: Table with pagination and actions.
- `UserFilterTabs.jsx`: Tabs for filtering by role and status.
- `UserStatusBadge.jsx`, `UserRoleBadge.jsx`: Visual badges.
- `UserForm.jsx`: Reusable form for create/edit.
- `DriverSelector.jsx`: Dropdown for linking driver.
- `BookingHistoryTable.jsx`: Table displaying customer's booking history.

## API (`src/api/userManagementApi.js`)
- `getAll`, `getById`, `create`, `update`, `updateStatus`, `resetPassword`, `changeRole`, `getBookingHistory`, `getAvailableDrivers`.

## Security & RBAC
- Routes protected via `ProtectedRoute` with allowed roles `ADMIN`.
- UI elements hide actions for non‑ADMIN users.
- Admin cannot lock their own account.

## UX Enhancements
- Toast notifications via `react-hot-toast`.
- Form validation with `react-hook-form`.
- Responsive layout using Tailwind CSS (consistent with internal web style).
- Confirmation modals for destructive actions (status toggle, delete).

## Build & Test
- `npm run build` succeeded after adding `react-hot-toast` dependency.
- No test script defined; `npm test` failed (missing script).

## Open Items
- Add unit/integration tests for user management flows.
- Consider code‑splitting large bundles (chunks > 500 KB) as suggested by Vite.

## Documentation Location
- File: `c:/Doan/bus-ticket-sdd/docs/changes/BT-USER-001-FE/implementation.md`
