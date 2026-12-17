import { TICKET_STATUS } from './constants';

/**
 * Status visual mapping configurations
 */
export const STATUS_CONFIG = {
  [TICKET_STATUS.OPEN]: {
    label: 'Open',
    color: 'blue',
    badgeStatus: 'processing',
    bg: '#e6f7ff',
    borderColor: '#91d5ff',
    textColor: '#096dd9',
  },
  [TICKET_STATUS.IN_PROGRESS]: {
    label: 'In Progress',
    color: 'warning',
    badgeStatus: 'warning',
    bg: '#fff7e6',
    borderColor: '#ffd591',
    textColor: '#d46b08',
  },
  [TICKET_STATUS.RESOLVED]: {
    label: 'Resolved',
    color: 'success',
    badgeStatus: 'success',
    bg: '#f6ffed',
    borderColor: '#b7eb8f',
    textColor: '#389e0d',
  },
  [TICKET_STATUS.CLOSED]: {
    label: 'Closed',
    color: 'default',
    badgeStatus: 'default',
    bg: '#f5f5f5',
    borderColor: '#d9d9d9',
    textColor: '#595959',
  },
};

/**
 * Get config object for a given status
 */
export const getStatusConfig = (status) => {
  return STATUS_CONFIG[status] || STATUS_CONFIG[TICKET_STATUS.OPEN];
};

/**
 * Get formatted display label for status
 */
export const getStatusLabel = (status) => {
  return getStatusConfig(status).label;
};

/**
 * Array of status options for Select dropdowns
 */
export const STATUS_OPTIONS = [
  { label: 'Open', value: TICKET_STATUS.OPEN },
  { label: 'In Progress', value: TICKET_STATUS.IN_PROGRESS },
  { label: 'Resolved', value: TICKET_STATUS.RESOLVED },
  { label: 'Closed', value: TICKET_STATUS.CLOSED },
];