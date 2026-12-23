import { Route, Routes } from 'react-router-dom';
import AppLayout from './layouts/AppLayout.tsx';
import BookCreatePage from './pages/BookCreatePage.tsx';
import BookDetailsPage from './pages/BookDetailsPage.tsx';
import BookEditPage from './pages/BookEditPage.tsx';
import BookListPage from './pages/BookListPage.tsx';
import HomePage from './pages/HomePage.tsx';
import LoginPage from './pages/LoginPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

// Every route sits inside AppLayout, so all pages share the same
// header, navigation and footer. AppLayout shows the matching page
// in the place where it renders <Outlet />.
function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="books" element={<BookListPage />} />
        <Route path="books/new" element={<BookCreatePage />} />
        <Route path="books/:id" element={<BookDetailsPage />} />
        <Route path="books/:id/edit" element={<BookEditPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
