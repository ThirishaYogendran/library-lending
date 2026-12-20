import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

// HashRouter keeps the page address after a # (for example /#/books).
// GitHub Pages only knows about index.html, so this stops "404" errors
// when someone refreshes or opens a link to an inner page.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
);
