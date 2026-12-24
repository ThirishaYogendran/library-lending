import { useEffect } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { isSessionValid, useAuthStore } from '../store/authStore.ts';
import { useToastStore } from '../store/toastStore.ts';

// Wraps pages that need a logged-in user. If there is no valid session,
// it sends the user to /login and remembers where they were going,
// so the login page can send them back afterwards.
// Note: this only hides pages in the browser. Real security must be
// enforced by a server, which this demo does not have.
function ProtectedRoute() {
  const session = useAuthStore((state) => state.session);
  const logout = useAuthStore((state) => state.logout);
  const showToast = useToastStore((state) => state.showToast);
  const location = useLocation();

  const hasExpired = session !== null && !isSessionValid(session);

  // Clear an expired token and tell the user why they were logged out.
  useEffect(() => {
    if (hasExpired) {
      logout();
      showToast('error', 'Your session expired. Please log in again.');
    }
  }, [hasExpired, logout, showToast]);

  if (!isSessionValid(session)) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <Outlet />;
}

export default ProtectedRoute;
