import { describe, expect, it } from 'vitest';
import { toBookFormData, validateBook } from './validateBook.ts';
import type { BookFormValues } from './validateBook.ts';

const validValues: BookFormValues = {
  title: 'Emma',
  author: 'Jane Austen',
  isbn: '978-1234567897',
  genre: 'Classic',
  publishedYear: '1815',
  totalCopies: '3',
  availableCopies: '2',
  description: 'A comedy of manners in Regency England.',
};

describe('validateBook', () => {
  it('returns no errors for a valid book', () => {
    expect(validateBook(validValues)).toEqual({});
  });

  it('requires a title that is not just spaces', () => {
    const errors = validateBook({ ...validValues, title: '   ' });
    expect(errors.title).toBe('Enter the book title.');
  });

  it('rejects an ISBN that is not 10 or 13 digits', () => {
    const errors = validateBook({ ...validValues, isbn: '12345' });
    expect(errors.isbn).toMatch(/10 or 13 digits/);
  });

  it('rejects a year in the future', () => {
    const nextYear = String(new Date().getFullYear() + 1);
    const errors = validateBook({ ...validValues, publishedYear: nextYear });
    expect(errors.publishedYear).toBeDefined();
  });

  it('does not allow more available copies than total copies', () => {
    const errors = validateBook({ ...validValues, totalCopies: '2', availableCopies: '5' });
    expect(errors.availableCopies).toBe(
      'Available copies cannot be more than total copies.',
    );
  });
});

describe('toBookFormData', () => {
  it('turns form text into typed book data', () => {
    const data = toBookFormData(validValues);
    expect(data.isbn).toBe('9781234567897'); // dashes removed
    expect(data.publishedYear).toBe(1815); // now a number
    expect(data.totalCopies).toBe(3);
  });
});
