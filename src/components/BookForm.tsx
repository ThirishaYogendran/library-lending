import { useState } from 'react';
import type { FormEvent } from 'react';
import { GENRES } from '../types/book.ts';
import type { BookFormData, Genre } from '../types/book.ts';
import {
  EMPTY_BOOK_FORM,
  toBookFormData,
  validateBook,
} from '../utils/validateBook.ts';
import type { BookFormValues } from '../utils/validateBook.ts';
import TextField from './TextField.tsx';

interface BookFormProps {
  initialValues?: BookFormValues;
  submitLabel: string;
  isSubmitting: boolean;
  onSubmit: (data: BookFormData) => void;
  onCancel: () => void;
}

type FieldName = keyof BookFormValues;

// One form used for both "Add book" (empty) and "Edit book" (pre-filled).
// Every input is controlled: its value lives in the "values" state.
function BookForm({
  initialValues = EMPTY_BOOK_FORM,
  submitLabel,
  isSubmitting,
  onSubmit,
  onCancel,
}: BookFormProps) {
  const [values, setValues] = useState<BookFormValues>(initialValues);
  // Fields the user has left (or all fields after a submit attempt).
  // Errors only show for these, so the form does not shout before typing.
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const errors = validateBook(values);
  const isValid = Object.keys(errors).length === 0;

  const showError = (field: FieldName) =>
    touched[field] || submitAttempted ? errors[field] : undefined;

  const setField = (field: FieldName) => (value: string) =>
    setValues((current) => ({ ...current, [field]: value }));

  const markTouched = (field: FieldName) => () =>
    setTouched((current) => ({ ...current, [field]: true }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); // stop the browser reloading the page
    setSubmitAttempted(true);
    if (isValid && !isSubmitting) {
      onSubmit(toBookFormData(values));
    }
  };

  const genreError = showError('genre');

  return (
    <form className="form card" onSubmit={handleSubmit} noValidate>
      <p className="field-hint">All fields are required.</p>

      <TextField
        id="title"
        label="Title"
        value={values.title}
        onChange={setField('title')}
        onBlur={markTouched('title')}
        error={showError('title')}
      />

      <TextField
        id="author"
        label="Author"
        value={values.author}
        onChange={setField('author')}
        onBlur={markTouched('author')}
        error={showError('author')}
      />

      <TextField
        id="isbn"
        label="ISBN"
        hint="10 or 13 digits. Dashes and spaces are fine."
        inputMode="numeric"
        value={values.isbn}
        onChange={setField('isbn')}
        onBlur={markTouched('isbn')}
        error={showError('isbn')}
      />

      <div className="field">
        <label htmlFor="genre">Genre</label>
        <select
          id="genre"
          name="genre"
          value={values.genre}
          onChange={(event) => setField('genre')(event.target.value as Genre | '')}
          onBlur={markTouched('genre')}
          aria-invalid={genreError ? true : undefined}
          aria-describedby={genreError ? 'genre-error' : undefined}
        >
          <option value="">Choose a genre</option>
          {GENRES.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
        {genreError && (
          <p id="genre-error" className="field-error">
            {genreError}
          </p>
        )}
      </div>

      <div className="form-row">
        <TextField
          id="publishedYear"
          label="Year published"
          inputMode="numeric"
          value={values.publishedYear}
          onChange={setField('publishedYear')}
          onBlur={markTouched('publishedYear')}
          error={showError('publishedYear')}
        />
        <TextField
          id="totalCopies"
          label="Total copies"
          inputMode="numeric"
          value={values.totalCopies}
          onChange={setField('totalCopies')}
          onBlur={markTouched('totalCopies')}
          error={showError('totalCopies')}
        />
        <TextField
          id="availableCopies"
          label="Available copies"
          inputMode="numeric"
          value={values.availableCopies}
          onChange={setField('availableCopies')}
          onBlur={markTouched('availableCopies')}
          error={showError('availableCopies')}
        />
      </div>

      <TextField
        id="description"
        label="Description"
        multiline
        value={values.description}
        onChange={setField('description')}
        onBlur={markTouched('description')}
        error={showError('description')}
      />

      <div className="form-actions">
        {/* Disabled while saving, and once the user has tried to submit
            an invalid form, until the errors are fixed. */}
        <button
          type="submit"
          className="button"
          disabled={isSubmitting || (submitAttempted && !isValid)}
        >
          {isSubmitting ? 'Saving…' : submitLabel}
        </button>
        <button
          type="button"
          className="button button-secondary"
          onClick={onCancel}
          disabled={isSubmitting}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default BookForm;
