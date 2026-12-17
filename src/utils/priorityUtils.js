import { TICKET_PRIORITY } from './constants';

/**
 * Priority visual mapping configurations
 */
export const PRIORITY_CONFIG = {
  [TICKET_PRIORITY.LOW]: {
    label: 'Low',
    color: 'cyan',
    textColor: '#08979c',
    order: 1,
  },
  [TICKET_PRIORITY.MEDIUM]: {
    label: 'Medium',
    color: 'blue',
    textColor: '#096dd9',
    order: 2,
  },
  [TICKET_PRIORITY.HIGH]: {
    label: 'High',
    color: 'orange',
    textColor: '#d46b08',
    order: 3,
  },
  [TICKET_PRIORITY.URGENT]: {
    label: 'Urgent',
    color: 'red',
    textColor: '#cf1322',
    order: 4,
  },
};

/**
 * Get config object for a given priority
 */
export const getPriorityConfig = (priority) => {
  return PRIORITY_CONFIG[priority] || PRIORITY_CONFIG[TICKET_PRIORITY.MEDIUM];
};

/**
 * Get formatted label for priority
 */
export const getPriorityLabel = (priority) => {
  return getPriorityConfig(priority).label;
};

/**
 * Array of priority options for Select dropdowns
 */
export const PRIORITY_OPTIONS = [
  { label: 'Low', value: TICKET_PRIORITY.LOW },
  { label: 'Medium', value: TICKET_PRIORITY.MEDIUM },
  { label: 'High', value: TICKET_PRIORITY.HIGH },
  { label: 'Urgent', value: TICKET_PRIORITY.URGENT },
];