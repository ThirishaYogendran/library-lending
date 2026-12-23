import type { MouseEvent } from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar.tsx';
import ToastContainer from '../components/ToastContainer.tsx';

// HashRouter uses the part after # as the page address, so a normal
// href="#main-content" link would change the page. Instead the skip link
// moves keyboard focus to the main area itself.
const skipToMain = (event: MouseEvent<HTMLAnchorElement>) => {
  event.preventDefault();
  document.getElementById('main-content')?.focus();
};

// The page frame shared by every route: header, main area and footer.
function AppLayout() {
  return (
    <div className="app-shell">
      {/* Lets keyboard users jump straight past the menu to the page content. */}
      <a className="skip-link" href="#main-content" onClick={skipToMain}>
        Skip to main content
      </a>

      <header className="site-header">
        <NavBar />
      </header>

      <main id="main-content" className="container" tabIndex={-1}>
        <Outlet />
      </main>

      <footer className="site-footer">
        <p className="container">
          Library Lending · 5COSC026W coursework demo. Sample data only:
          books you add, edit or delete are reset when the page is refreshed.
        </p>
      </footer>

      <ToastContainer />
    </div>
  );
}

export default AppLayout;
