import { Link, useParams } from 'react-router-dom';
import AvailabilityBadge from '../components/AvailabilityBadge.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import { useBook } from '../hooks/useBooks.ts';

// A dynamic route: /books/3 shows the book with id 3.
// useParams reads the ":id" part of the address. It is always a string,
// so it is turned into a number before use.
function BookDetailsPage() {
  const { id } = useParams();
  const bookId = Number(id);
  const isValidId = Number.isInteger(bookId) && bookId > 0;
  const { data: book, isPending, isError, error } = useBook(bookId);

  return (
    <>
      <title>{book ? `${book.title} · Library Lending` : 'Book · Library Lending'}</title>
      <p>
        <Link to="/books">← Back to all books</Link>
      </p>

      {!isValidId && (
        <ErrorMessage message="That is not a valid book address." />
      )}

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
        </article>
      )}
    </>
  );
}

export default BookDetailsPage;
