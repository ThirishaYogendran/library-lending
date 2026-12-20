import { Link } from 'react-router-dom';

// Shown for any address that does not match a route.
function NotFoundPage() {
  return (
    <>
      <title>Page not found · Library Lending</title>
      <h1>Page not found</h1>
      <p>Sorry, we could not find that page.</p>
      <Link to="/" className="button">
        Go to the home page
      </Link>
    </>
  );
}

export default NotFoundPage;
