import { create } from 'zustand';
import { mockUsers } from '../mock/users';

export const useUserStore = create((set) => ({
  users: mockUsers,
  loading: false,

  /**
   * Add a new user
   */
  createUser: async (userData) => {
    set({ loading: true });
    await new Promise((resolve) => setTimeout(resolve, 300));

    const newUser = {
      id: `usr-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      title: userData.title || 'Team Member',
      department: userData.department || 'General',
      avatar: userData.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150',
      isActive: true,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      users: [newUser, ...state.users],
      loading: false,
    }));

    return newUser;
  },

  /**
   * Update an existing user profile or role
   */
  updateUser: (userId, updatedFields) => {
    set((state) => ({
      users: state.users.map((u) => (u.id === userId ? { ...u, ...updatedFields } : u)),
    }));
  },

  /**
   * Toggle user account active status
   */
  toggleUserStatus: (userId) => {
    set((state) => ({
      users: state.users.map((u) => (u.id === userId ? { ...u, isActive: !u.isActive } : u)),
    }));
  },
}));

export default useUserStore;