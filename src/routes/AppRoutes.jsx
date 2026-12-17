import { Routes, Route, Navigate } from "react-router-dom";

// Layouts
import AppLayout from "../layouts/AppLayout";
import AuthLayout from "../layouts/AuthLayout";

// Guard Wrappers
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

// Pages
import LoginPage from "../pages/auth/LoginPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import TicketListPage from "../pages/tickets/TicketListPage";
import CreateTicketPage from "../pages/tickets/CreateTicketPage";
import TicketDetailsPage from "../pages/tickets/TicketDetailsPage";
import UserManagementPage from "../pages/users/UserManagementPage";
import CategoryManagementPage from "../pages/categories/CategoryManagementPage";
import NotFoundPage from "../pages/errors/NotFoundPage";
import UnauthorizedPage from "../pages/errors/UnauthorizedPage";

// Constants
import { USER_ROLES as ROLES } from "../utils/constants";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Auth Layout & Public Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>

      {/* Protected Routes inside AppLayout */}
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          {/* Default Redirects */}
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          {/* Accessible to All Authenticated Roles */}
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/tickets" element={<TicketListPage />} />
          <Route path="/tickets/create" element={<CreateTicketPage />} />
          <Route path="/tickets/:id" element={<TicketDetailsPage />} />

          {/* Admin Only Restricted Routes */}
          <Route element={<RoleRoute allowedRoles={[ROLES.ADMIN]} />}>
            <Route path="/users" element={<UserManagementPage />} />
            <Route path="/categories" element={<CategoryManagementPage />} />
          </Route>

          {/* Error Pages inside Main Layout */}
          <Route path="/403" element={<UnauthorizedPage />} />
        </Route>
      </Route>

      {/* Fallback 404 Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
