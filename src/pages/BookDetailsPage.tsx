import { Link, useParams } from 'react-router-dom';

// A dynamic route: /books/3 shows the book with id 3.
// useParams reads the ":id" part of the address. It is always a string.
function BookDetailsPage() {
  const { id } = useParams();

  return (
    <>
      <title>Book details · Library Lending</title>
      <h1>Book {id}</h1>
      <p>Full details for this book will appear here in a later step.</p>
      <Link to="/books">Back to all books</Link>
    </>
  );
}

export default BookDetailsPage;
