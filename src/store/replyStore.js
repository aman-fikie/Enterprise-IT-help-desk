import { create } from 'zustand';
import { mockReplies } from '../mock/replies';

export const useReplyStore = create((set, get) => ({
  repliesByTicket: mockReplies,
  loading: false,

  /**
   * Get replies for a specific ticket ID
   */
  getRepliesByTicketId: (ticketId) => {
    return get().repliesByTicket[ticketId] || [];
  },

  /**
   * Delete a reply message
   */
  deleteReply: (ticketId, replyId) => {
    set((state) => {
      const thread = state.repliesByTicket[ticketId] || [];
      const updatedThread = thread.filter((r) => r.id !== replyId);

      return {
        repliesByTicket: {
          ...state.repliesByTicket,
          [ticketId]: updatedThread,
        },
      };
    });
  },
}));

export default useReplyStore;