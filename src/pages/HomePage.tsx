import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <>
      <title>Home · Library Lending</title>
      <section className="hero">
        <h1>Find your next book</h1>
        <p>
          Browse the library catalogue, see which books are available and
          build a list of books you want to borrow.
        </p>
        <Link to="/books" className="button">
          Browse books
        </Link>
      </section>
    </>
  );
}

export default HomePage;
