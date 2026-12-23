import { GENRES } from '../types/book.ts';
import type { BookFormData, Genre } from '../types/book.ts';

// What the form holds while the user types. Inputs always give text,
// so numbers are kept as strings until the form is submitted.
export interface BookFormValues {
  title: string;
  author: string;
  isbn: string;
  genre: Genre | '';
  publishedYear: string;
  totalCopies: string;
  availableCopies: string;
  description: string;
}

export type BookFormErrors = Partial<Record<keyof BookFormValues, string>>;

export const EMPTY_BOOK_FORM: BookFormValues = {
  title: '',
  author: '',
  isbn: '',
  genre: '',
  publishedYear: '',
  totalCopies: '1',
  availableCopies: '1',
  description: '',
};

const isWholeNumber = (value: string) => /^\d+$/.test(value.trim());

// Checks every field and returns a message for each one that is wrong.
// An empty object means the form is valid.
export function validateBook(values: BookFormValues): BookFormErrors {
  const errors: BookFormErrors = {};
  const thisYear = new Date().getFullYear();

  // Rule 1: title is required (spaces alone do not count) and not too long.
  const title = values.title.trim();
  if (title === '') {
    errors.title = 'Enter the book title.';
  } else if (title.length > 120) {
    errors.title = 'The title must be 120 characters or fewer.';
  }

  // Rule 2: author must have at least 2 characters.
  if (values.author.trim().length < 2) {
    errors.author = 'Enter the author’s name (at least 2 characters).';
  }

  // Rule 3: ISBN must be 10 or 13 digits. Spaces and dashes are allowed.
  const isbnDigits = values.isbn.replace(/[\s-]/g, '');
  if (!/^(\d{10}|\d{13})$/.test(isbnDigits)) {
    errors.isbn = 'The ISBN must be 10 or 13 digits, for example 9781234567897.';
  }

  // Rule 4: a genre must be chosen from the list.
  if (!GENRES.includes(values.genre as Genre)) {
    errors.genre = 'Choose a genre.';
  }

  // Rule 5: year must be a whole number between 1450 and this year.
  const year = Number(values.publishedYear);
  if (!isWholeNumber(values.publishedYear) || year < 1450 || year > thisYear) {
    errors.publishedYear = `Enter a year between 1450 and ${thisYear}.`;
  }

  // Rule 6: total copies must be a whole number from 1 to 99.
  const total = Number(values.totalCopies);
  if (!isWholeNumber(values.totalCopies) || total < 1 || total > 99) {
    errors.totalCopies = 'Total copies must be a whole number from 1 to 99.';
  }

  // Rule 7 (cross-field): available copies cannot be more than total copies.
  const available = Number(values.availableCopies);
  if (!isWholeNumber(values.availableCopies)) {
    errors.availableCopies = 'Available copies must be a whole number.';
  } else if (!errors.totalCopies && available > total) {
    errors.availableCopies = 'Available copies cannot be more than total copies.';
  }

  // Rule 8: description needs at least 10 characters and at most 500.
  const description = values.description.trim();
  if (description.length < 10) {
    errors.description = 'Write a short description (at least 10 characters).';
  } else if (description.length > 500) {
    errors.description = 'The description must be 500 characters or fewer.';
  }

  return errors;
}

// Turns valid form text into the typed data the service layer expects.
export function toBookFormData(values: BookFormValues): BookFormData {
  return {
    title: values.title.trim(),
    author: values.author.trim(),
    isbn: values.isbn.replace(/[\s-]/g, ''),
    genre: values.genre as Genre,
    publishedYear: Number(values.publishedYear),
    totalCopies: Number(values.totalCopies),
    availableCopies: Number(values.availableCopies),
    description: values.description.trim(),
  };
}

// Turns a saved book into form text, so the edit form starts filled in.
export function toBookFormValues(book: BookFormData): BookFormValues {
  return {
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    genre: book.genre,
    publishedYear: String(book.publishedYear),
    totalCopies: String(book.totalCopies),
    availableCopies: String(book.availableCopies),
    description: book.description,
  };
}
