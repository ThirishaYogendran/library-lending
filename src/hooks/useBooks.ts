import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  borrowBooks,
  createBook,
  deleteBook,
  getBookById,
  getBooks,
  updateBook,
} from '../services/bookService.ts';
import type { BookFormData } from '../types/book.ts';

// Query keys name each piece of cached data, so the same data
// is never fetched twice and can be refreshed after changes.
export const bookKeys = {
  all: ['books'] as const,
  detail: (id: number) => ['books', id] as const,
};

// ---------- Reading (queries) ----------

// Gives a page the list of books plus isPending / isError / error flags.
export function useBooks() {
  return useQuery({
    queryKey: bookKeys.all,
    queryFn: getBooks,
  });
}

// Loads one book. "enabled" stops the request when the id is not a number.
export function useBook(id: number) {
  return useQuery({
    queryKey: bookKeys.detail(id),
    queryFn: () => getBookById(id),
    enabled: Number.isInteger(id) && id > 0,
  });
}

// ---------- Changing (mutations) ----------
// After a change succeeds, "invalidating" the book queries makes every
// page that shows books reload them, so the screen updates straight away.

export function useCreateBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: BookFormData) => createBook(data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKeys.all }),
  });
}

export function useUpdateBook(id: number) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: BookFormData) => updateBook(id, data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKeys.all }),
  });
}

export function useDeleteBook() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteBook(id),
    onSuccess: (_result, id) => {
      queryClient.removeQueries({ queryKey: bookKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: bookKeys.all });
    },
  });
}

// Borrows every book in the list. Invalidating refreshes the copy counts.
export function useBorrowBooks() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (ids: number[]) => borrowBooks(ids),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookKeys.all }),
  });
}
