import type { Book } from '../types/book.ts';
import { BOOKS_URL, FAKE_DELAY_MS } from './config.ts';

// The service layer: the only code that knows where book data comes from.
// Pages and components call these functions and never use fetch() themselves.

// Waits for a short time, to behave like a real network request.
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// A copy of the books kept in memory after the first load.
// Create, update and delete (added later) change this copy, so changes
// are lost when the page is refreshed. The app tells the user this.
let booksCache: Book[] | null = null;

async function loadBooks(): Promise<Book[]> {
  if (booksCache) {
    return booksCache;
  }

  const response = await fetch(BOOKS_URL);

  // fetch() only fails by itself when there is no network.
  // A 404 or 500 still "succeeds", so the status must be checked here.
  if (!response.ok) {
    throw new Error(`Could not load books (error ${response.status}).`);
  }

  booksCache = (await response.json()) as Book[];
  return booksCache;
}

export async function getBooks(): Promise<Book[]> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);
  return [...books];
}

export async function getBookById(id: number): Promise<Book> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);

  const book = books.find((item) => item.id === id);
  if (!book) {
    throw new Error('We could not find a book with that id.');
  }
  return book;
}
