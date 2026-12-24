import type { Book, BookFormData } from '../types/book.ts';
import { BOOKS_URL, FAKE_DELAY_MS } from './config.ts';

// The service layer: the only code that knows where book data comes from.
// Pages and components call these functions and never use fetch() themselves.
// Every function returns a Promise, like a real API would.

// Waits for a short time, to behave like a real network request.
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// A copy of the books kept in memory after the first load.
// Create, update and delete change this copy only, so changes are lost
// when the page is refreshed. The app tells the user this.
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

function findIndexOrThrow(books: Book[], id: number): number {
  const index = books.findIndex((book) => book.id === id);
  if (index === -1) {
    throw new Error('We could not find a book with that id.');
  }
  return index;
}

// ---------- Read ----------

export async function getBooks(): Promise<Book[]> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);
  return [...books];
}

export async function getBookById(id: number): Promise<Book> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);
  return books[findIndexOrThrow(books, id)];
}

// ---------- Create ----------

export async function createBook(data: BookFormData): Promise<Book> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);

  // A real server would choose the id. Here we use the highest id + 1.
  const nextId = books.reduce((max, book) => Math.max(max, book.id), 0) + 1;
  const newBook: Book = { id: nextId, ...data };

  booksCache = [...books, newBook];
  return newBook;
}

// ---------- Update ----------

export async function updateBook(id: number, data: BookFormData): Promise<Book> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);

  const index = findIndexOrThrow(books, id);
  const updatedBook: Book = { id, ...data };

  // Build a new array instead of changing the old one.
  booksCache = books.map((book, i) => (i === index ? updatedBook : book));
  return updatedBook;
}

// ---------- Delete ----------

export async function deleteBook(id: number): Promise<void> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);

  findIndexOrThrow(books, id);
  booksCache = books.filter((book) => book.id !== id);
}

// ---------- Borrow ----------

// Lends one copy of each chosen book by lowering its available copies.
// It is "all or nothing": if any book has no copies left, nothing changes.
export async function borrowBooks(ids: number[]): Promise<Book[]> {
  const books = await loadBooks();
  await wait(FAKE_DELAY_MS);

  for (const id of ids) {
    const book = books[findIndexOrThrow(books, id)];
    if (book.availableCopies < 1) {
      throw new Error(`"${book.title}" has no copies left to borrow.`);
    }
  }

  booksCache = books.map((book) =>
    ids.includes(book.id) ? { ...book, availableCopies: book.availableCopies - 1 } : book,
  );
  return booksCache.filter((book) => ids.includes(book.id));
}
