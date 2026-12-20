import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// TanStack Query keeps loaded data in a cache shared by every page.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000, // treat loaded data as fresh for one minute
      retry: 1, // try a failed request once more before showing an error
      refetchOnWindowFocus: false,
    },
  },
});

// HashRouter keeps the page address after a # (for example /#/books).
// GitHub Pages only knows about index.html, so this stops "404" errors
// when someone refreshes or opens a link to an inner page.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <HashRouter>
        <App />
      </HashRouter>
    </QueryClientProvider>
  </StrictMode>,
);
