// The shape of one book record in public/data/books.json.
export interface Book {
  id: number;
  title: string;
  author: string;
  isbn: string; // 10 or 13 digits (sample values, not real ISBNs)
  genre: Genre;
  publishedYear: number;
  totalCopies: number;
  availableCopies: number;
  description: string;
}

// The fixed list of genres a book can have.
// Written as an array first so the app can also show it in a dropdown.
export const GENRES = [
  'Adventure',
  'Children',
  'Classic',
  'Fantasy',
  'Horror',
  'Mystery',
  'Science Fiction',
] as const;

export type Genre = (typeof GENRES)[number];

// The data a user fills in on the create/edit form.
// The id is left out because the app creates it.
export type BookFormData = Omit<Book, 'id'>;
