import { Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.tsx';
import BasketPage from './pages/BasketPage.tsx';
import BookCreatePage from './pages/BookCreatePage.tsx';
import BookDetailsPage from './pages/BookDetailsPage.tsx';
import BookEditPage from './pages/BookEditPage.tsx';
import BookListPage from './pages/BookListPage.tsx';
import HomePage from './pages/HomePage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';
import ProtectedRoute from './routes/ProtectedRoute.tsx';

// Every route sits inside AppLayout, so all pages share the same
// header, navigation and footer. AppLayout shows the matching page
// in the place where it renders <Outlet />.
// Routes inside <ProtectedRoute> need the user to be logged in.
function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        {/* Public pages */}
        <Route index element={<HomePage />} />
        <Route path="books" element={<BookListPage />} />
        <Route path="books/:id" element={<BookDetailsPage />} />
        <Route path="login" element={<LoginPage />} />

        {/* Pages for logged-in users only */}
        <Route element={<ProtectedRoute />}>
          <Route path="books/new" element={<BookCreatePage />} />
          <Route path="books/:id/edit" element={<BookEditPage />} />
          <Route path="basket" element={<BasketPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
