import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sampleBooks } from '../test/testData.ts';

// Remove the pretend network delay so the tests run quickly.
vi.mock('./config.ts', () => ({ BOOKS_URL: '/data/books.json', FAKE_DELAY_MS: 0 }));

// The service keeps books in memory, so each test loads a fresh copy of it.
async function loadService() {
  vi.resetModules();
  return import('./bookService.ts');
}

function mockFetch(response: Partial<Response>) {
  const fetchMock = vi.fn().mockResolvedValue(response);
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

describe('bookService', () => {
  beforeEach(() => {
    mockFetch({ ok: true, status: 200, json: () => Promise.resolve(sampleBooks) });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loads the books from the JSON file', async () => {
    const { getBooks } = await loadService();
    const books = await getBooks();
    expect(books).toHaveLength(3);
    expect(fetch).toHaveBeenCalledWith('/data/books.json');
  });

  it('throws a friendly error when the server answers with an error', async () => {
    mockFetch({ ok: false, status: 500 });
    const { getBooks } = await loadService();
    await expect(getBooks()).rejects.toThrow('Could not load books (error 500).');
  });

  it('creates, updates and deletes a book in memory', async () => {
    const { createBook, updateBook, deleteBook, getBooks } = await loadService();
    const { id: _id, ...data } = sampleBooks[0];

    const created = await createBook({ ...data, title: 'New Book' });
    expect(created.id).toBe(4); // highest id (3) + 1

    const updated = await updateBook(created.id, { ...data, title: 'Renamed' });
    expect(updated.title).toBe('Renamed');

    await deleteBook(created.id);
    const books = await getBooks();
    expect(books.find((book) => book.id === created.id)).toBeUndefined();
  });

  it('throws when asked for a book that does not exist', async () => {
    const { getBookById } = await loadService();
    await expect(getBookById(999)).rejects.toThrow('We could not find a book with that id.');
  });

  it('borrowing lowers available copies by one', async () => {
    const { borrowBooks, getBookById } = await loadService();
    await borrowBooks([2, 3]);
    expect((await getBookById(2)).availableCopies).toBe(1);
    expect((await getBookById(3)).availableCopies).toBe(0);
  });

  it('borrows nothing if one book has no copies left', async () => {
    const { borrowBooks, getBookById } = await loadService();
    // Book 1 (Dracula) has 0 available copies in the test data.
    await expect(borrowBooks([2, 1])).rejects.toThrow('"Dracula" has no copies left to borrow.');
    expect((await getBookById(2)).availableCopies).toBe(2);
  });
});
