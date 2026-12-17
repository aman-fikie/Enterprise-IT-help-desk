import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useThemeStore = create(
  persist(
    (set, get) => ({
      theme: 'light',

      /**
       * Toggle theme between light and dark
       */
      toggleTheme: () => {
        const nextTheme = get().theme === 'light' ? 'dark' : 'light';
        const root = document.documentElement;

        if (nextTheme === 'dark') {
          root.classList.add('dark');
          root.setAttribute('data-theme', 'dark');
        } else {
          root.classList.remove('dark');
          root.setAttribute('data-theme', 'light');
        }

        set({ theme: nextTheme });
      },

      /**
       * Explicitly set theme mode
       */
      setTheme: (themeMode) => {
        const root = document.documentElement;
        if (themeMode === 'dark') {
          root.classList.add('dark');
          root.setAttribute('data-theme', 'dark');
        } else {
          root.classList.remove('dark');
          root.setAttribute('data-theme', 'light');
        }
        set({ theme: themeMode });
      },
    }),
    {
      name: 'app_theme_mode',
    }
  )
);

export default useThemeStore;