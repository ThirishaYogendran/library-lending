# Library Lending

A single-page web app for a small library. Visitors can browse and search the book catalogue. A logged-in librarian can add, edit and delete books and build a borrow list.

Built for **5COSC026W Advanced Client-Side Development** (University of Westminster / IIT) by **Thirisha Yogendran (20241211)**.

**Live site:** https://thirishayogendran.github.io/library-lending/

**Repository:** https://github.com/ThirishaYogendran/library-lending

> **Demo login (fake account, for testing only):** email `demo@library.test`, password `Library123`

---

## Tech stack

| Area | Tool |
| --- | --- |
| Framework | React 19 with TypeScript (strict mode) |
| Build tool | Vite 8 |
| Routing | React Router 7 with `HashRouter` (works on GitHub Pages) |
| Server data | TanStack Query 5 (loading, error and cache for book data) |
| Global state | Zustand 5 (login session, borrow list, toast messages) |
| Tests | Vitest, React Testing Library and jsdom |
| Linting | oxlint |
| Deployment | GitHub Pages using the `gh-pages` package |

## Setup and installation

You need **Node.js 20 or newer** (built with Node 26) and **npm**, plus **Git**.

```bash
git clone https://github.com/ThirishaYogendran/library-lending.git
cd library-lending
npm install
```

## Running the application

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server. Open the link it prints (http://localhost:5173/library-lending/). |
| `npm test` | Runs all automated tests once. |
| `npm run build` | Type-checks the code and builds the production files into `dist/`. |
| `npm run preview` | Serves the built `dist/` folder locally to check the production build. |
| `npm run lint` | Checks the code with oxlint. |
| `npm run deploy` | Builds the app and publishes `dist/` to the `gh-pages` branch (the live site). |

## Features

**Browsing (anyone)**
- Book catalogue loaded from a JSON file with `fetch`, with a loading message, an error message with **Try again**, and an empty state.
- Search by title or author, filter by genre, sort by title, author or year, and paginate (8 books per page).
- Book details page using a dynamic route (`/books/:id`), showing how many copies are available.
- A friendly 404 page for unknown addresses, and a clear message when a book id does not exist.

**Librarian (after logging in)**
- **Create** a book with a validated form.
- **Edit** a book. The form opens already filled in with the book's current details.
- **Delete** a book after confirming in a dialog.
- **Borrow list**: add up to 5 available books, remove them, and confirm borrowing. Confirming lowers each book's available copies by one. If any book has no copies left, nothing is borrowed.
- Toast messages confirm each action (no `alert()` is used).

**Login and protected pages**
- Simulated login with a fake token that expires after 30 minutes.
- `/books/new`, `/books/:id/edit` and `/basket` are protected. Logged-out users are sent to the login page and then returned to the page they wanted.
- Logging out clears the session, the borrow list and cached data.

**Forms and validation (8 rules)**
- Title is required and at most 120 characters. Author needs at least 2 characters.
- ISBN must have 10 or 13 digits. Genre must be chosen from the list.
- Year must be between 1450 and the current year. Total copies must be 1 to 99.
- Available copies cannot be more than total copies. Description must be 10 to 500 characters.
- Errors appear under each field after leaving it or pressing submit, and the submit button is disabled until they are fixed.
- The login form checks the email format and a minimum password length of 8.

**Responsive design and accessibility**
- Mobile-first layout with one breakpoint at 768px: a collapsible menu on small screens, and a card grid that adds columns as space allows.
- Semantic HTML landmarks, labelled form fields, errors linked with `aria-describedby`, `aria-live` regions for results and toasts, a skip link, visible keyboard focus and a native `<dialog>` for delete confirmation.
- Respects the "reduce motion" setting.
- Lighthouse (mobile): Accessibility **100** on the Home and Books pages.

## Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home | Public |
| `/books` | Book list (search, filter, sort, pages) | Public |
| `/books/:id` | Book details | Public |
| `/login` | Log in | Public |
| `/books/new` | Add a book | Protected |
| `/books/:id/edit` | Edit a book | Protected |
| `/basket` | Borrow list | Protected |
| `*` | Not found (404) | Public |

All pages share one layout (`AppLayout`) with the header, navigation and footer. Because the site uses `HashRouter`, addresses look like `.../library-lending/#/books`. This lets GitHub Pages serve every route without a server-side redirect.

## Screenshots

| Page | Screenshot |
| --- | --- |
| Home | ![Home page](docs/screenshots/home.png) |
| Book list | ![Book list with search and filters](docs/screenshots/books.png) |
| Book details | ![Book details page](docs/screenshots/book-details.png) |
| Form validation | ![Add book form showing validation errors](docs/screenshots/form-errors.png) |
| Delete confirmation | ![Delete confirmation dialog](docs/screenshots/delete-dialog.png) |
| Login | ![Login page](docs/screenshots/login.png) |
| Borrow list | ![Borrow list page](docs/screenshots/basket.png) |
| Mobile view | ![Book list on a phone-sized screen](docs/screenshots/mobile.png) |

## JSON data structure

The book data is in `public/data/books.json`, an array of 20 book objects. The app reads it with `fetch` in `src/services/bookService.ts`. The TypeScript type is in `src/types/book.ts`.

```json
{
  "id": 1,
  "title": "Pride and Prejudice",
  "author": "Jane Austen",
  "isbn": "9781002082195",
  "genre": "Classic",
  "publishedYear": 1813,
  "totalCopies": 4,
  "availableCopies": 2,
  "description": "Elizabeth Bennet navigates manners, marriage and first impressions in Regency England."
}
```

| Field | Type | Meaning |
| --- | --- | --- |
| `id` | number | Unique id, used in the address `/books/:id` |
| `title` | string | Book title |
| `author` | string | Author's name |
| `isbn` | string | 10 or 13 digit ISBN (sample values) |
| `genre` | string | One of: Adventure, Children, Classic, Fantasy, Horror, Mystery, Science Fiction |
| `publishedYear` | number | Year first published |
| `totalCopies` | number | Copies the library owns |
| `availableCopies` | number | Copies on the shelf now (never more than `totalCopies`) |
| `description` | string | Short summary |

There is no real back end. After the first load, the service keeps the books in memory, and create, update and delete change that copy. **Changes are lost when the page is refreshed.** The footer on every page says so.

## Project structure

```
public/data/books.json   sample book data
src/
  components/   reusable UI parts (BookCard, BookForm, TextField, ConfirmDialog, NavBar, ...)
  hooks/        TanStack Query hooks for books (useBooks, useCreateBook, ...)
  layouts/      AppLayout shared by every page
  pages/        one component per route
  routes/       ProtectedRoute
  services/     bookService (data) and authService (simulated login)
  store/        Zustand stores: authStore, basketStore, toastStore
  test/         test setup and sample data
  types/        TypeScript types
  utils/        filtering, pagination and validation functions
```

## Testing

The tests use **Vitest** with **React Testing Library** and run in **jsdom** (a browser simulated in Node). Run them with `npm test`.

35 tests in 10 files:

| File | What it checks |
| --- | --- |
| `utils/validateBook.test.ts` | Each book form rule and the conversion of form text into typed data |
| `utils/validateLogin.test.ts` | Email and password rules |
| `utils/filterBooks.test.ts` | Search, genre filter, sorting and pagination |
| `services/bookService.test.ts` | Loading with a mocked `fetch`, server errors, create, update and delete, and borrowing (all or nothing) |
| `store/authStore.test.ts` | Login with the demo account, wrong password, token saved in `sessionStorage`, logout and expiry |
| `store/basketStore.test.ts` | Adding and removing books, no duplicates, and the 5-book limit |
| `components/BookCard.test.tsx` | Title link, author and availability text |
| `components/BookForm.test.tsx` | Error messages and disabled submit on an empty form, and correct data on a valid one |
| `routes/ProtectedRoute.test.tsx` | Redirect when logged out or when the token has expired, and access when logged in |
| `pages/BookListPage.test.tsx` | Loading, error (with Try again) and empty states |

## Deployment

The app is hosted on GitHub Pages from the `gh-pages` branch.

- `vite.config.ts` sets `base: '/library-lending/'`, so built files load from the repository's sub-folder.
- `HashRouter` keeps the route after the `#`, so refreshing a page such as `#/books/3` still works on GitHub Pages.
- `npm run deploy` runs the build and then `gh-pages -d dist`.

## Security note: where the token is stored

The fake login token is kept in **`sessionStorage`** through Zustand's `persist` middleware. It survives a page refresh but is cleared when the tab is closed, and it expires after 30 minutes. Any JavaScript running on the page can read `sessionStorage`, so an XSS attack could steal the token. React escapes text by default and the app never inserts raw HTML, which lowers that risk. A real application would have the server set the token in an `HttpOnly`, `Secure` cookie, which JavaScript cannot read. This app is client-side only, so the login is a simulation and must not be used to protect real data.

## Known limitations

- No real back end or real login: data changes and the session last only for the current tab.
- ISBNs are sample values and are checked for length only, not for a valid check digit.
- Borrowed books cannot be returned yet, so available copies only go down (until the page is refreshed).

## Reflection

<!-- TODO (Thirisha): write 250–400 words here IN YOUR OWN WORDS. Cover:
  - what you built and why
  - technical challenges and how you solved them
  - what you learned
  - what you would improve with more time
  - which AI tools you used and how they helped
  - your token-storage choice (sessionStorage) and its security risks
  The same text goes in Section 14 of the evidence PDF. Delete this comment when done. -->

_To be written._

## AI tools declaration

<!-- TODO (Thirisha): read this carefully, correct anything that is not accurate, and make the percentage honest. -->

- **Tool used:** Claude (Anthropic), used as a coding assistant and tutor throughout the project.
- **Purpose:**
  - Explaining the coursework specification and planning the app.
  - Step-by-step guidance on setting up Node, Git, Vite and GitHub Pages on a new Mac.
  - Writing most of the React and TypeScript code, the CSS and the tests from my step-by-step requests.
  - Explaining what each file and concept does (components, hooks, TanStack Query, Zustand, routing and testing).
  - Helping to structure this README.
- **What I did myself:** chose the domain, ran and tested every feature in the browser, ran the tests and Lighthouse, made every commit and deployment from my own account, took the screenshots, and wrote the reflection and the evidence explanations.
- **How much of the code was influenced:** roughly **90%** of the submitted code was written by Claude and then reviewed, run and tested by me.
- I have checked, run and tested all of the code, and I can explain how it works.
