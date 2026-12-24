import { useState } from 'react';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard.tsx';
import BookFilters from '../components/BookFilters.tsx';
import EmptyState from '../components/EmptyState.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import Pagination from '../components/Pagination.tsx';
import { useBooks } from '../hooks/useBooks.ts';
import { useIsLoggedIn } from '../store/authStore.ts';
import { filterBooks, paginate } from '../utils/filterBooks.ts';
import type { BookFilters as Filters } from '../utils/filterBooks.ts';

const BOOKS_PER_PAGE = 8;

const DEFAULT_FILTERS: Filters = { search: '', genre: 'All', sort: 'title' };

// Lists the books with search, filter, sort and pages.
// The filters and current page are local state: only this page uses them.
function BookListPage() {
  const { data: books, isPending, isError, error, refetch } = useBooks();
  const isLoggedIn = useIsLoggedIn();
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [page, setPage] = useState(1);

  // Go back to page 1 whenever the filters change.
  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
    setPage(1);
  };

  const matchingBooks = books ? filterBooks(books, filters) : [];
  const totalPages = Math.ceil(matchingBooks.length / BOOKS_PER_PAGE);
  const booksOnPage = paginate(matchingBooks, page, BOOKS_PER_PAGE);

  return (
    <>
      <title>Books · Library Lending</title>
      <div className="page-heading">
        <h1>Books</h1>
        {isLoggedIn && (
          <Link to="/books/new" className="button">
            Add a book
          </Link>
        )}
      </div>

      {isPending && <LoadingSpinner label="Loading books…" />}

      {isError && (
        <ErrorMessage message={error.message} onRetry={() => refetch()} />
      )}

      {books && (
        <>
          <BookFilters filters={filters} onChange={handleFiltersChange} />

          <p className="result-count" aria-live="polite">
            {matchingBooks.length} {matchingBooks.length === 1 ? 'book' : 'books'} found
          </p>

          {matchingBooks.length === 0 ? (
            <EmptyState title="No books match your search">
              <p>Try a different title, author or genre.</p>
              <button
                type="button"
                className="button"
                onClick={() => handleFiltersChange(DEFAULT_FILTERS)}
              >
                Clear filters
              </button>
            </EmptyState>
          ) : (
            <ul className="book-grid">
              {booksOnPage.map((book) => (
                <li key={book.id}>
                  <BookCard book={book} />
                </li>
              ))}
            </ul>
          )}

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </>
  );
}

export default BookListPage;
