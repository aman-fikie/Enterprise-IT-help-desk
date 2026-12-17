import { useAuth } from './useAuth';

/**
 * Custom hook providing fine-grained permission flags based on the logged-in user's role.
 */
export function usePermissions() {
  const { role, isAdmin, isAgent, isCustomer, user } = useAuth();

  // Helper to check if a resource belongs to the current user
  const isOwner = (resourceUserId) => user?.id === resourceUserId;

  return {
    // Ticket Permissions
    canCreateTicket: Boolean(user), // All authenticated users can create tickets
    canEditTicket: (ticket) => isAdmin || (isCustomer && isOwner(ticket?.customerId)),
    canDeleteTicket: isAdmin,
    canChangeStatus: isAdmin || isAgent,
    canAssignTicket: isAdmin || isAgent,

    // Reply Permissions
    canAddReply: Boolean(user),
    canDeleteReply: (reply) => isAdmin || isOwner(reply?.userId),

    // Administrative Permissions
    canManageUsers: isAdmin,
    canManageCategories: isAdmin,
    canAccessAdminDashboard: isAdmin || isAgent,

    // Raw Role Flags
    isAdmin,
    isAgent,
    isCustomer,
    role,
  };
}

export default usePermissions;