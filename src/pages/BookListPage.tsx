import BookCard from '../components/BookCard.tsx';
import EmptyState from '../components/EmptyState.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import { useBooks } from '../hooks/useBooks.ts';

// Lists every book. Handles the four states of loaded data:
// loading, error, empty and success.
function BookListPage() {
  const { data: books, isPending, isError, error, refetch } = useBooks();

  return (
    <>
      <title>Books · Library Lending</title>
      <h1>Books</h1>

      {isPending && <LoadingSpinner label="Loading books…" />}

      {isError && (
        <ErrorMessage message={error.message} onRetry={() => refetch()} />
      )}

      {books && books.length === 0 && (
        <EmptyState title="No books yet">
          <p>The catalogue is empty.</p>
        </EmptyState>
      )}

      {books && books.length > 0 && (
        <ul className="book-grid">
          {books.map((book) => (
            <li key={book.id}>
              <BookCard book={book} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export default BookListPage;
