import { useQuery } from '@tanstack/react-query';
import { getBookById, getBooks } from '../services/bookService.ts';

// Query keys name each piece of cached data, so the same data
// is never fetched twice and can be refreshed after changes.
export const bookKeys = {
  all: ['books'] as const,
  detail: (id: number) => ['books', id] as const,
};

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
    enabled: Number.isInteger(id),
  });
}
