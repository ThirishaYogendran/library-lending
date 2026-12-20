import { GENRES } from '../types/book.ts';
import type { Genre } from '../types/book.ts';
import type { BookFilters as Filters, SortOption } from '../utils/filterBooks.ts';

interface BookFiltersProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

// The search box, genre filter and sort menu above the book list.
// Every input is "controlled": its value comes from the parent's state,
// and every change is sent back up through onChange.
function BookFilters({ filters, onChange }: BookFiltersProps) {
  return (
    <form
      className="filters"
      role="search"
      aria-label="Filter books"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="field">
        <label htmlFor="search">Search title or author</label>
        <input
          id="search"
          type="search"
          value={filters.search}
          onChange={(event) => onChange({ ...filters, search: event.target.value })}
        />
      </div>

      <div className="field">
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          value={filters.genre}
          onChange={(event) =>
            onChange({ ...filters, genre: event.target.value as Genre | 'All' })
          }
        >
          <option value="All">All genres</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="field">
        <label htmlFor="sort">Sort by</label>
        <select
          id="sort"
          value={filters.sort}
          onChange={(event) =>
            onChange({ ...filters, sort: event.target.value as SortOption })
          }
        >
          <option value="title">Title (A–Z)</option>
          <option value="author">Author (A–Z)</option>
          <option value="year-newest">Newest first</option>
          <option value="year-oldest">Oldest first</option>
        </select>
      </div>
    </form>
  );
}

export default BookFilters;
