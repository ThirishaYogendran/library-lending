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
export type Genre =
  | 'Adventure'
  | 'Children'
  | 'Classic'
  | 'Fantasy'
  | 'Horror'
  | 'Mystery'
  | 'Science Fiction';

// The data a user fills in on the create/edit form.
// The id is left out because the app creates it.
export type BookFormData = Omit<Book, 'id'>;
