import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// Global state for the "borrow list": books the user has picked to borrow.
// The book list, details page, menu and basket page all use it.

export const MAX_BASKET_SIZE = 5;

interface BasketState {
  bookIds: number[];
  addToBasket: (bookId: number) => void;
  removeFromBasket: (bookId: number) => void;
  clearBasket: () => void;
}

export const useBasketStore = create<BasketState>()(
  persist(
    (set) => ({
      bookIds: [],

      addToBasket: (bookId) =>
        set((state) => {
          const alreadyAdded = state.bookIds.includes(bookId);
          const isFull = state.bookIds.length >= MAX_BASKET_SIZE;
          if (alreadyAdded || isFull) return state;
          return { bookIds: [...state.bookIds, bookId] };
        }),

      removeFromBasket: (bookId) =>
        set((state) => ({ bookIds: state.bookIds.filter((id) => id !== bookId) })),

      clearBasket: () => set({ bookIds: [] }),
    }),
    {
      name: 'library-basket',
      storage: createJSONStorage(() => sessionStorage),
    },
  ),
);
