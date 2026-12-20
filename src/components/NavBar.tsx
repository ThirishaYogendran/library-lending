import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

// The site title and main menu. On small screens the menu folds
// behind a "Menu" button; isOpen is local state because only this
// component needs to know whether the menu is open.
function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar container" aria-label="Main">
      <Link to="/" className="brand" onClick={closeMenu}>
        Library Lending
      </Link>

      <button
        type="button"
        className="menu-toggle"
        aria-expanded={isOpen}
        aria-controls="main-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        Menu
      </button>

      <ul id="main-menu" className={isOpen ? 'nav-links open' : 'nav-links'}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/books" onClick={closeMenu}>
            Books
          </NavLink>
        </li>
        <li>
          <NavLink to="/login" onClick={closeMenu}>
            Log in
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default NavBar;
