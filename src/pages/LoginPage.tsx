import { useState } from 'react';
import type { FormEvent } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import ErrorMessage from '../components/ErrorMessage.tsx';
import TextField from '../components/TextField.tsx';
import { DEMO_EMAIL, DEMO_PASSWORD } from '../services/authService.ts';
import { useAuthStore, useIsLoggedIn } from '../store/authStore.ts';
import { useToastStore } from '../store/toastStore.ts';
import { validateLogin } from '../utils/validateLogin.ts';
import type { LoginValues } from '../utils/validateLogin.ts';

interface LocationState {
  from?: string;
}

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isLoggedIn = useIsLoggedIn();
  const showToast = useToastStore((state) => state.showToast);

  // Local state: only the login form needs these values.
  const [values, setValues] = useState<LoginValues>({ email: '', password: '' });
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const errors = validateLogin(values);
  const isValid = Object.keys(errors).length === 0;
  // The page the user tried to open before being sent here, if any.
  const redirectTo = (location.state as LocationState | null)?.from ?? '/books';

  if (isLoggedIn) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);
    setLoginError(null);
    if (!isValid) return;

    setIsSubmitting(true);
    try {
      await login(values.email, values.password);
      showToast('success', 'You are logged in.');
      navigate(redirectTo, { replace: true });
    } catch (error) {
      setLoginError(error instanceof Error ? error.message : 'Login failed.');
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <title>Log in · Library Lending</title>
      <h1>Log in</h1>

      <div className="message demo-note">
        <p>
          <strong>Demo account:</strong> email <code>{DEMO_EMAIL}</code>, password{' '}
          <code>{DEMO_PASSWORD}</code>. This is a pretend login for coursework.
          Never use a real password here.
        </p>
      </div>

      {loginError && <ErrorMessage message={loginError} />}

      <form className="form card" onSubmit={handleSubmit} noValidate>
        <TextField
          id="email"
          label="Email"
          type="email"
          autoComplete="username"
          value={values.email}
          onChange={(email) => setValues((current) => ({ ...current, email }))}
          error={submitAttempted ? errors.email : undefined}
        />
        <TextField
          id="password"
          label="Password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={(password) => setValues((current) => ({ ...current, password }))}
          error={submitAttempted ? errors.password : undefined}
        />
        <div className="form-actions">
          <button
            type="submit"
            className="button"
            disabled={isSubmitting || (submitAttempted && !isValid)}
          >
            {isSubmitting ? 'Logging in…' : 'Log in'}
          </button>
        </div>
      </form>
    </>
  );
}

export default LoginPage;
