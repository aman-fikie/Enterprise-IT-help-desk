import { useMemo } from 'react';
import { useTicketStore } from '../store/ticketStore';

/**
 * Custom hook for ticket list management, search/filter state, and CRUD operations.
 */
export function useTickets() {
  const tickets = useTicketStore((state) => state.tickets);
  const activeTicket = useTicketStore((state) => state.activeTicket);
  const filters = useTicketStore((state) => state.filters);
  const loading = useTicketStore((state) => state.loading);
  const setFilters = useTicketStore((state) => state.setFilters);
  const resetFilters = useTicketStore((state) => state.resetFilters);
  const createTicket = useTicketStore((state) => state.createTicket);
  const updateTicketStatus = useTicketStore((state) => state.updateTicketStatus);
  const fetchTicketById = useTicketStore((state) => state.fetchTicketById);
  const addReply = useTicketStore((state) => state.addReply);

  // Compute filtered tickets array dynamically
  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      // Search by ID, Title, or Customer Name
      const searchLower = (filters.search || '').toLowerCase();
      const matchesSearch =
        !filters.search ||
        ticket.title.toLowerCase().includes(searchLower) ||
        ticket.id.toString().includes(searchLower) ||
        (ticket.customerName && ticket.customerName.toLowerCase().includes(searchLower));

      // Filter by Status
      const matchesStatus = !filters.status || ticket.status === filters.status;

      // Filter by Priority
      const matchesPriority = !filters.priority || ticket.priority === filters.priority;

      // Filter by Category
      const matchesCategory =
        !filters.categoryId || String(ticket.categoryId) === String(filters.categoryId);

      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });
  }, [tickets, filters]);

  return {
    tickets: filteredTickets,
    rawTickets: tickets,
    activeTicket,
    filters,
    loading,
    setFilters,
    resetFilters,
    createTicket,
    updateTicketStatus,
    fetchTicketById,
    addReply,
  };
}

export default useTickets;