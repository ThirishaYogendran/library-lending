import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import { useBooks } from '../hooks/useBooks.ts';
import { MAX_BASKET_SIZE, useBasketStore } from '../store/basketStore.ts';
import { useToastStore } from '../store/toastStore.ts';

// The user's borrow list (protected: only logged-in users can open it).
// The chosen ids come from the Zustand basket store; the book details
// come from the server data loaded by TanStack Query.
function BasketPage() {
  const { data: books, isPending, isError, error } = useBooks();
  const bookIds = useBasketStore((state) => state.bookIds);
  const removeFromBasket = useBasketStore((state) => state.removeFromBasket);
  const clearBasket = useBasketStore((state) => state.clearBasket);
  const showToast = useToastStore((state) => state.showToast);

  const chosenBooks = books ? books.filter((book) => bookIds.includes(book.id)) : [];

  const handleConfirm = () => {
    clearBasket();
    showToast(
      'success',
      `Borrow request sent for ${chosenBooks.length} ${chosenBooks.length === 1 ? 'book' : 'books'} (demo only).`,
    );
  };

  return (
    <>
      <title>My borrow list · Library Lending</title>
      <h1>My borrow list</h1>
      <p className="field-hint">You can borrow up to {MAX_BASKET_SIZE} books at a time.</p>

      {isPending && <LoadingSpinner label="Loading your list…" />}
      {isError && <ErrorMessage message={error.message} />}

      {books && chosenBooks.length === 0 && (
        <EmptyState title="Your borrow list is empty">
          <p>Open a book and choose “Add to borrow list”.</p>
          <Link to="/books" className="button">
            Browse books
          </Link>
        </EmptyState>
      )}

      {chosenBooks.length > 0 && (
        <>
          <ul className="basket-list">
            {chosenBooks.map((book) => (
              <li key={book.id} className="card basket-item">
                <div>
                  <h2>
                    <Link to={`/books/${book.id}`}>{book.title}</Link>
                  </h2>
                  <p className="book-author">by {book.author}</p>
                </div>
                <button
                  type="button"
                  className="button button-secondary"
                  onClick={() => removeFromBasket(book.id)}
                  aria-label={`Remove ${book.title} from your borrow list`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="form-actions">
            <button type="button" className="button" onClick={handleConfirm}>
              Confirm borrowing
            </button>
          </div>
        </>
      )}
    </>
  );
}

export default BasketPage;
