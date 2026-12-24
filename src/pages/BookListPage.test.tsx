import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getBooks } from '../services/bookService.ts';
import { sampleBooks } from '../test/testData.ts';
import BookListPage from './BookListPage.tsx';

// Replace the real service with a fake one, so no network is used.
vi.mock('../services/bookService.ts', () => ({ getBooks: vi.fn() }));

function renderPage() {
  // A fresh cache for each test, with no automatic retries.
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  render(
    <QueryClientProvider client={queryClient}>
      <MemoryRouter>
        <BookListPage />
      </MemoryRouter>
    </QueryClientProvider>,
  );
}

describe('BookListPage', () => {
  beforeEach(() => {
    vi.mocked(getBooks).mockReset();
  });

  it('shows a loading message, then the books', async () => {
    vi.mocked(getBooks).mockResolvedValue(sampleBooks);
    renderPage();

    expect(screen.getByRole('status')).toHaveTextContent('Loading books');
    expect(await screen.findByRole('link', { name: 'Emma' })).toBeInTheDocument();
    expect(screen.getByText('3 books found')).toBeInTheDocument();
  });

  it('shows an error message with a retry button when loading fails', async () => {
    vi.mocked(getBooks).mockRejectedValue(new Error('Could not load books (error 500).'));
    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load books');
    expect(screen.getByRole('button', { name: 'Try again' })).toBeInTheDocument();
  });

  it('shows an empty message when there are no books', async () => {
    vi.mocked(getBooks).mockResolvedValue([]);
    renderPage();

    expect(await screen.findByText('No books match your search')).toBeInTheDocument();
  });
});
