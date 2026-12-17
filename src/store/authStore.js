import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockUsers } from '../mock/users';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: mockUsers[0], // Defaults to Sarah Jenkins (Admin)
      token: 'mock-jwt-token-admin-01',
      isAuthenticated: true,
      loading: false,
      error: null,

      /**
       * Authenticate user with email and password
       */
      login: async (email, password) => {
        set({ loading: true, error: null });
        try {
          // Simulate network latency
          await new Promise((resolve) => setTimeout(resolve, 600));

          const foundUser = mockUsers.find(
            (u) => u.email.toLowerCase() === email.toLowerCase()
          );

          if (!foundUser) {
            throw new Error('No account found with this email address.');
          }

          if (!foundUser.isActive) {
            throw new Error('Your account is deactivated. Please contact support.');
          }

          if (password !== 'password123') {
            throw new Error('Incorrect password. Please try again.');
          }

          const mockToken = `mock-jwt-token-${foundUser.id}`;

          set({
            user: foundUser,
            token: mockToken,
            isAuthenticated: true,
            loading: false,
            error: null,
          });

          return foundUser;
        } catch (err) {
          set({ loading: false, error: err.message });
          throw err;
        }
      },

      /**
       * Clear authentication session
       */
      logout: () => {
        set({
          user: null,
          token: null,
          isAuthenticated: false,
          error: null,
        });
      },

      /**
       * Update current profile details
       */
      updateUser: (updatedData) => {
        const currentUser = get().user;
        if (!currentUser) return;

        set({
          user: {
            ...currentUser,
            ...updatedData,
          },
        });
      },
    }),
    {
      name: 'auth_session',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;