import type { Book, Genre } from '../types/book.ts';

export type SortOption = 'title' | 'author' | 'year-newest' | 'year-oldest';

export interface BookFilters {
  search: string;
  genre: Genre | 'All';
  sort: SortOption;
}

// Returns the books that match the search text and genre, in the chosen order.
// It is a plain function (no React), so it is easy to unit test.
export function filterBooks(books: Book[], filters: BookFilters): Book[] {
  const searchText = filters.search.trim().toLowerCase();

  const matching = books.filter((book) => {
    const matchesSearch =
      searchText === '' ||
      book.title.toLowerCase().includes(searchText) ||
      book.author.toLowerCase().includes(searchText);
    const matchesGenre = filters.genre === 'All' || book.genre === filters.genre;
    return matchesSearch && matchesGenre;
  });

  // Sort a copy, so the original array is never changed.
  return [...matching].sort((a, b) => {
    switch (filters.sort) {
      case 'author':
        return a.author.localeCompare(b.author);
      case 'year-newest':
        return b.publishedYear - a.publishedYear;
      case 'year-oldest':
        return a.publishedYear - b.publishedYear;
      default:
        return a.title.localeCompare(b.title);
    }
  });
}

// Cuts the list into pages and returns just the items for one page.
export function paginate<T>(items: T[], page: number, pageSize: number): T[] {
  const start = (page - 1) * pageSize;
  return items.slice(start, start + pageSize);
}
