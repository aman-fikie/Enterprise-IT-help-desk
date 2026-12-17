import { USER_ROLES } from '../utils/constants';

export const mockReplies = {
  // Replies for Ticket #TCK-1001 (VPN Connectivity issue)
  'TCK-1001': [
    {
      id: 'rep-101',
      ticketId: 'TCK-1001',
      userId: 'usr-cust-01',
      userName: 'Emily Watson',
      userRole: USER_ROLES.CUSTOMER,
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      content:
        "Hi Team,\n\nI'm attaching the VPN log file snippet below:\n\n`[2026-08-15 09:12:01] [Error] TLS Handshake failed: Remote server closed socket unexpected (Code: 0x80090304)`\n\nHope this helps pinpoint the issue!",
      createdAt: '2026-08-15T09:30:00.000Z',
      isInternalNote: false,
    },
    {
      id: 'rep-102',
      ticketId: 'TCK-1001',
      userId: 'usr-agent-01',
      userName: 'David Chen',
      userRole: USER_ROLES.AGENT,
      userAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
      content:
        'Hi Emily,\n\nThanks for providing the error log. `0x80090304` indicates a TLS cipher suite mismatch introduced in the recent macOS Sonoma update.\n\nWe have pushed an updated configuration profile to your device via Jamf. Please open Self Service, force a policy sync, and test connecting again.',
      createdAt: '2026-08-15T10:45:00.000Z',
      isInternalNote: false,
    },
    {
      id: 'rep-103',
      ticketId: 'TCK-1001',
      userId: 'usr-cust-01',
      userName: 'Emily Watson',
      userRole: USER_ROLES.CUSTOMER,
      userAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
      content:
        'Sync completed! The connection held steady for 2 hours before dropping once during a heavy file transfer. Is there anything else we should check?',
      createdAt: '2026-08-16T11:20:00.000Z',
      isInternalNote: false,
    },
  ],

  // Replies for Ticket #TCK-1002 (Production API Gateway issue)
  'TCK-1002': [
    {
      id: 'rep-201',
      ticketId: 'TCK-1002',
      userId: 'usr-agent-02',
      userName: 'Elena Rostova',
      userRole: USER_ROLES.AGENT,
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      content:
        'Hello Robert,\n\nOur DevOps team is currently investigating the Gateway timeouts. We noticed an unexpected spike in latency originating from downstream microservices around 07:45 UTC.\n\nWe will update this ticket as soon as we pinpoint the culprit.',
      createdAt: '2026-08-17T08:15:00.000Z',
      isInternalNote: false,
    },
  ],

  // Replies for Ticket #TCK-1003 (Okta SSO Access Provisioning)
  'TCK-1003': [
    {
      id: 'rep-301',
      ticketId: 'TCK-1003',
      userId: 'usr-admin-01',
      userName: 'Sarah Jenkins',
      userRole: USER_ROLES.ADMIN,
      userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
      content:
        'Hi Emily,\n\nAll requested security groups (AWS-Dev-Admin, GitHub-Org-Member, Jira-Contributor) have been assigned to Alex Rivera in Okta. An activation link has been sent directly to his email address.\n\nMarking this ticket as Resolved.',
      createdAt: '2026-08-13T16:45:00.000Z',
      isInternalNote: false,
    },
  ],
};

export default mockReplies;