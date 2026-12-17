/**
 * User Roles supported in the ticketing system
 */
export const USER_ROLES = {
  ADMIN: 'ADMIN',
  AGENT: 'AGENT',
  CUSTOMER: 'CUSTOMER',
};

/**
 * Ticket Status Enum
 */
export const TICKET_STATUS = {
  OPEN: 'OPEN',
  IN_PROGRESS: 'IN_PROGRESS',
  RESOLVED: 'RESOLVED',
  CLOSED: 'CLOSED',
};

/**
 * Ticket Priority Enum
 */
export const TICKET_PRIORITY = {
  LOW: 'LOW',
  MEDIUM: 'MEDIUM',
  HIGH: 'HIGH',
  URGENT: 'URGENT',
};

/**
 * Storage Keys for LocalStorage
 */
export const STORAGE_KEYS = {
  AUTH_SESSION: 'auth_session',
  THEME_MODE: 'app_theme_mode',
};

/**
 * Default Pagination Settings
 */
export const PAGINATION_DEFAULTS = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 20, 50, 100],
};