import { create } from 'zustand';
import { mockTickets } from '../mock/tickets';
import { mockReplies } from '../mock/replies';
import { TICKET_STATUS, TICKET_PRIORITY } from '../utils/constants';

export const useTicketStore = create((set, get) => ({
  tickets: mockTickets,
  activeTicket: null,
  replies: mockReplies,
  loading: false,
  error: null,

  // Global Filter State
  filters: {
    search: '',
    status: '',
    priority: '',
    categoryId: '',
  },

  /**
   * Set dynamic filter criteria
   */
  setFilters: (newFilters) => {
    set((state) => ({
      filters: { ...state.filters, ...newFilters },
    }));
  },

  /**
   * Reset all table filters
   */
  resetFilters: () => {
    set({
      filters: { search: '', status: '', priority: '', categoryId: '' },
    });
  },

  /**
   * Fetch a single ticket and load its corresponding reply thread
   */
  fetchTicketById: (ticketId) => {
    set({ loading: true });
    const ticket = get().tickets.find((t) => t.id === ticketId) || null;
    set({ activeTicket: ticket, loading: false });
    return ticket;
  },

  /**
   * Create a new ticket
   */
  createTicket: async (ticketData, currentUser) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 400));

    const newTicket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      title: ticketData.title,
      description: ticketData.description,
      status: TICKET_STATUS.OPEN,
      priority: ticketData.priority || TICKET_PRIORITY.MEDIUM,
      categoryId: ticketData.categoryId,
      categoryName: ticketData.categoryName || 'General Support',
      customerId: currentUser?.id || 'usr-cust-01',
      customerName: currentUser?.name || 'Anonymous User',
      customerAvatar: currentUser?.avatar || '',
      assignedAgentId: null,
      agentName: 'Unassigned',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: ticketData.tags || [],
    };

    set((state) => ({
      tickets: [newTicket, ...state.tickets],
      loading: false,
    }));

    return newTicket;
  },

  /**
   * Update ticket status (e.g. Open -> In Progress -> Resolved)
   */
  updateTicketStatus: (ticketId, newStatus) => {
    set((state) => {
      const updatedTickets = state.tickets.map((ticket) =>
        ticket.id === ticketId
          ? { ...ticket, status: newStatus, updatedAt: new Date().toISOString() }
          : ticket
      );

      const updatedActive =
        state.activeTicket?.id === ticketId
          ? { ...state.activeTicket, status: newStatus, updatedAt: new Date().toISOString() }
          : state.activeTicket;

      return { tickets: updatedTickets, activeTicket: updatedActive };
    });
  },

  /**
   * Assign or reassign ticket to an agent
   */
  assignTicket: (ticketId, agent) => {
    set((state) => {
      const updatedTickets = state.tickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              assignedAgentId: agent.id,
              agentName: agent.name,
              updatedAt: new Date().toISOString(),
            }
          : ticket
      );

      return { tickets: updatedTickets };
    });
  },

  /**
   * Add a new reply to a ticket thread
   */
  addReply: (ticketId, replyData, currentUser) => {
    const newReply = {
      id: `rep-${Date.now()}`,
      ticketId,
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      userAvatar: currentUser.avatar,
      content: replyData.content,
      isInternalNote: replyData.isInternalNote || false,
      createdAt: new Date().toISOString(),
    };

    set((state) => {
      const currentThread = state.replies[ticketId] || [];
      const updatedReplies = {
        ...state.replies,
        [ticketId]: [...currentThread, newReply],
      };

      // Also update updatedAt on ticket
      const updatedTickets = state.tickets.map((t) =>
        t.id === ticketId ? { ...t, updatedAt: new Date().toISOString() } : t
      );

      return {
        replies: updatedReplies,
        tickets: updatedTickets,
      };
    });

    return newReply;
  },
}));

export default useTicketStore;