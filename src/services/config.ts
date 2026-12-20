// The one place the address of the book data is written.
// import.meta.env.BASE_URL is "/library-lending/" (from vite.config.ts),
// so this works both on localhost and on GitHub Pages.
export const BOOKS_URL = `${import.meta.env.BASE_URL}data/books.json`;

// How long the pretend "server" takes to answer, in milliseconds.
export const FAKE_DELAY_MS = 400;
