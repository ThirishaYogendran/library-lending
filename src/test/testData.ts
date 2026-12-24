import type { Book } from '../types/book.ts';

// Small, fixed sample books used by several test files.
export const sampleBooks: Book[] = [
  {
    id: 1,
    title: 'Dracula',
    author: 'Bram Stoker',
    isbn: '9781111111111',
    genre: 'Horror',
    publishedYear: 1897,
    totalCopies: 3,
    availableCopies: 0,
    description: 'A vampire story.',
  },
  {
    id: 2,
    title: 'Emma',
    author: 'Jane Austen',
    isbn: '9782222222222',
    genre: 'Classic',
    publishedYear: 1815,
    totalCopies: 2,
    availableCopies: 2,
    description: 'A comedy of manners.',
  },
  {
    id: 3,
    title: 'The Time Machine',
    author: 'H. G. Wells',
    isbn: '9783333333333',
    genre: 'Science Fiction',
    publishedYear: 1895,
    totalCopies: 1,
    availableCopies: 1,
    description: 'Travel to the far future.',
  },
];
