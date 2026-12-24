// Runs before every test file.
import '@testing-library/jest-dom/vitest'; // adds matchers like toBeInTheDocument()
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

// Remove anything rendered by one test before the next test starts.
afterEach(() => {
  cleanup();
  sessionStorage.clear();
});
