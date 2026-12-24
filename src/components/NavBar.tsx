import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuthStore, useIsLoggedIn } from '../store/authStore.ts';
import { useBasketStore } from '../store/basketStore.ts';
import { useToastStore } from '../store/toastStore.ts';

// The site title and main menu. On small screens the menu folds
// behind a "Menu" button; isOpen is local state because only this
// component needs to know whether the menu is open.
function NavBar() {
  const [isOpen, setIsOpen] = useState(false);
  const isLoggedIn = useIsLoggedIn();
  const userName = useAuthStore((state) => state.session?.user.name);
  const logout = useAuthStore((state) => state.logout);
  const basketCount = useBasketStore((state) => state.bookIds.length);
  const clearBasket = useBasketStore((state) => state.clearBasket);
  const showToast = useToastStore((state) => state.showToast);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();
  // Set when Log out is clicked; the actual logout happens once the
  // home page is showing (see the effect below). A ref is used because
  // changing it does not need to re-draw anything.
  const logoutPending = useRef(false);

  const closeMenu = () => setIsOpen(false);

  const finishLogout = () => {
    logout();
    clearBasket();
    queryClient.clear();
    showToast('success', 'You have logged out.');
  };

  // Logging out: first go to the home page, then clear the token, the
  // borrow list and cached data. Clearing first would make a protected
  // page (like the borrow list) send the user to the login page instead.
  const handleLogout = () => {
    closeMenu();
    if (location.pathname === '/') {
      finishLogout();
      return;
    }
    logoutPending.current = true;
    navigate('/', { replace: true });
  };

  // Runs after every render: finishes a pending logout
  // once the home page is showing.
  useEffect(() => {
    if (logoutPending.current && location.pathname === '/') {
      logoutPending.current = false;
      finishLogout();
    }
  });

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
          <NavLink to="/books" end onClick={closeMenu}>
            Books
          </NavLink>
        </li>
        {isLoggedIn ? (
          <>
            <li>
              <NavLink to="/books/new" onClick={closeMenu}>
                Add a book
              </NavLink>
            </li>
            <li>
              <NavLink to="/basket" onClick={closeMenu}>
                Borrow list ({basketCount})
              </NavLink>
            </li>
            <li>
              <button type="button" className="nav-button" onClick={handleLogout}>
                Log out{userName ? ` (${userName})` : ''}
              </button>
            </li>
          </>
        ) : (
          <li>
            <NavLink to="/login" onClick={closeMenu}>
              Log in
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default NavBar;
