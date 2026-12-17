import { useAuthStore } from '../store/authStore';
import { USER_ROLES } from '../utils/constants';

/**
 * Custom hook to consume authentication state and user helper methods.
 */
export function useAuth() {
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const login = useAuthStore((state) => state.login);
  const logout = useAuthStore((state) => state.logout);
  const updateUser = useAuthStore((state) => state.updateUser);

  const role = user?.role || null;
  const isAdmin = role === USER_ROLES.ADMIN;
  const isAgent = role === USER_ROLES.AGENT;
  const isCustomer = role === USER_ROLES.CUSTOMER;

  return {
    user,
    token,
    role,
    isAuthenticated,
    isAdmin,
    isAgent,
    isCustomer,
    login,
    logout,
    updateUser,
  };
}

export default useAuth;