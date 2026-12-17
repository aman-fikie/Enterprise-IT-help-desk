import { create } from 'zustand';
import { mockCategories } from '../mock/categories';

export const useCategoryStore = create((set) => ({
  categories: mockCategories,
  loading: false,

  /**
   * Create a new category
   */
  createCategory: (categoryData) => {
    const newCategory = {
      id: `cat-${Date.now()}`,
      name: categoryData.name,
      slug: categoryData.name.toLowerCase().replace(/\s+/g, '-'),
      description: categoryData.description || '',
      color: categoryData.color || '#417ca3',
      ticketCount: 0,
      createdAt: new Date().toISOString(),
    };

    set((state) => ({
      categories: [...state.categories, newCategory],
    }));

    return newCategory;
  },

  /**
   * Update existing category details
   */
  updateCategory: (id, categoryData) => {
    set((state) => ({
      categories: state.categories.map((c) =>
        c.id === id ? { ...c, ...categoryData } : c
      ),
    }));
  },

  /**
   * Delete a category
   */
  deleteCategory: (id) => {
    set((state) => ({
      categories: state.categories.filter((c) => c.id !== id),
    }));
  },
}));

export default useCategoryStore;