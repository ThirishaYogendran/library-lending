import { Link } from 'react-router-dom';
import type { Book } from '../types/book.ts';
import AvailabilityBadge from './AvailabilityBadge.tsx';

interface BookCardProps {
  book: Book;
}

// A summary of one book, used in the book list (and later on the Home page).
function BookCard({ book }: BookCardProps) {
  return (
    <article className="card book-card">
      <p className="book-genre">{book.genre}</p>
      <h2 className="book-title">
        <Link to={`/books/${book.id}`}>{book.title}</Link>
      </h2>
      <p className="book-author">by {book.author}</p>
      <AvailabilityBadge
        available={book.availableCopies}
        total={book.totalCopies}
      />
    </article>
  );
}

export default BookCard;
