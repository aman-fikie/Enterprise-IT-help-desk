import { USER_ROLES } from './constants';

/**
 * Check if a resource belongs to a given user
 */
export const isResourceOwner = (user, resourceUserId) => {
  if (!user || !resourceUserId) return false;
  return user.id === resourceUserId;
};

/**
 * Verify if user has permission to change ticket status
 */
export const canUserChangeStatus = (user) => {
  if (!user) return false;
  return user.role === USER_ROLES.ADMIN || user.role === USER_ROLES.AGENT;
};

/**
 * Verify if user can edit a ticket
 */
export const canUserEditTicket = (user, ticket) => {
  if (!user || !ticket) return false;
  if (user.role === USER_ROLES.ADMIN) return true;
  if (user.role === USER_ROLES.CUSTOMER && isResourceOwner(user, ticket.customerId)) {
    return true;
  }
  return false;
};

/**
 * Verify if user can delete a ticket
 */
export const canUserDeleteTicket = (user) => {
  if (!user) return false;
  return user.role === USER_ROLES.ADMIN;
};

/**
 * Verify if user can assign or reassign tickets
 */
export const canUserAssignTicket = (user) => {
  if (!user) return false;
  return user.role === USER_ROLES.ADMIN || user.role === USER_ROLES.AGENT;
};

/**
 * Verify if user can access admin dashboard & settings
 */
export const canUserAccessAdmin = (user) => {
  if (!user) return false;
  return user.role === USER_ROLES.ADMIN;
};

/**
 * Verify if user can manage team users or categories
 */
export const canUserManageSystem = (user) => {
  if (!user) return false;
  return user.role === USER_ROLES.ADMIN;
};