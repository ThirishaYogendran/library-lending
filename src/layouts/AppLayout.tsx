import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar.tsx';

// The page frame shared by every route: header, main area and footer.
function AppLayout() {
  return (
    <div className="app-shell">
      {/* Lets keyboard users jump straight past the menu to the page content. */}
      <a className="skip-link" href="#main-content">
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
          Library Lending · 5COSC026W coursework demo. Sample data only.
        </p>
      </footer>
    </div>
  );
}

export default AppLayout;
