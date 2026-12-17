import { useAuth } from "../../hooks";
import { USER_ROLES } from "../../utils";
import AdminDashboard from "./AdminDashboard";
import AgentDashboard from "./AgentDashboard";
import CustomerDashboard from "./CustomerDashboard";

/**
 * Smart Dashboard Router - Renders role-tailored dashboard view.
 */
export default function DashboardPage() {
  const { role } = useAuth();

  switch (role) {
    case USER_ROLES.ADMIN:
      return <AdminDashboard />;
    case USER_ROLES.AGENT:
      return <AgentDashboard />;
    case USER_ROLES.CUSTOMER:
    default:
      return <CustomerDashboard />;
  }
}
