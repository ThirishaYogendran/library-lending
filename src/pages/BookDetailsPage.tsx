import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AvailabilityBadge from '../components/AvailabilityBadge.tsx';
import ConfirmDialog from '../components/ConfirmDialog.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import { useBook, useDeleteBook } from '../hooks/useBooks.ts';
import { useToastStore } from '../store/toastStore.ts';

// A dynamic route: /books/3 shows the book with id 3.
// useParams reads the ":id" part of the address. It is always a string,
// so it is turned into a number before use.
function BookDetailsPage() {
  const { id } = useParams();
  const bookId = Number(id);
  const isValidId = Number.isInteger(bookId) && bookId > 0;
  const navigate = useNavigate();
  const { data: book, isPending, isError, error } = useBook(bookId);
  const deleteBook = useDeleteBook();
  const showToast = useToastStore((state) => state.showToast);

  // Local UI state: only this page cares whether the dialog is open.
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleDelete = () => {
    if (!book) return;
    deleteBook.mutate(book.id, {
      onSuccess: () => {
        setIsConfirmOpen(false);
        showToast('success', `“${book.title}” was deleted.`);
        navigate('/books');
      },
      onError: (deleteError) => {
        setIsConfirmOpen(false);
        showToast('error', `The book could not be deleted. ${deleteError.message}`);
      },
    });
  };

  return (
    <>
      <title>{book ? `${book.title} · Library Lending` : 'Book · Library Lending'}</title>
      <p>
        <Link to="/books">← Back to all books</Link>
      </p>

      {!isValidId && <ErrorMessage message="That is not a valid book address." />}

      {isValidId && isPending && <LoadingSpinner label="Loading book…" />}

      {isValidId && isError && <ErrorMessage message={error.message} />}

      {book && (
        <article className="card book-details">
          <p className="book-genre">{book.genre}</p>
          <h1>{book.title}</h1>
          <p className="book-author">by {book.author}</p>
          <AvailabilityBadge
            available={book.availableCopies}
            total={book.totalCopies}
          />
          <p>{book.description}</p>
          <dl className="details-list">
            <dt>Published</dt>
            <dd>{book.publishedYear}</dd>
            <dt>ISBN</dt>
            <dd>{book.isbn}</dd>
          </dl>

          <div className="form-actions">
            <Link to={`/books/${book.id}/edit`} className="button">
              Edit book
            </Link>
            <button
              type="button"
              className="button button-danger"
              onClick={() => setIsConfirmOpen(true)}
            >
              Delete book
            </button>
          </div>

          <ConfirmDialog
            isOpen={isConfirmOpen}
            title="Delete this book?"
            message={`“${book.title}” will be removed from the catalogue.`}
            confirmLabel="Yes, delete it"
            isBusy={deleteBook.isPending}
            onConfirm={handleDelete}
            onCancel={() => setIsConfirmOpen(false)}
          />
        </article>
      )}
    </>
  );
}

export default BookDetailsPage;
