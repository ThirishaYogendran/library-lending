import { useNavigate, useParams } from 'react-router-dom';
import BookForm from '../components/BookForm.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import LoadingSpinner from '../components/LoadingSpinner.tsx';
import { useBook, useUpdateBook } from '../hooks/useBooks.ts';
import { useToastStore } from '../store/toastStore.ts';
import type { BookFormData } from '../types/book.ts';
import { toBookFormValues } from '../utils/validateBook.ts';

function BookEditPage() {
  const { id } = useParams();
  const bookId = Number(id);
  const navigate = useNavigate();
  const { data: book, isPending, isError, error } = useBook(bookId);
  const updateBook = useUpdateBook(bookId);
  const showToast = useToastStore((state) => state.showToast);

  const handleSubmit = (data: BookFormData) => {
    updateBook.mutate(data, {
      onSuccess: (saved) => {
        showToast('success', `Changes to “${saved.title}” were saved.`);
        navigate(`/books/${saved.id}`);
      },
    });
  };

  return (
    <>
      <title>Edit book · Library Lending</title>
      <h1>Edit book</h1>

      {isPending && <LoadingSpinner label="Loading book…" />}
      {isError && <ErrorMessage message={error.message} />}
      {updateBook.isError && (
        <ErrorMessage
          message={`Your changes could not be saved. ${updateBook.error.message}`}
        />
      )}

      {/* The form only appears once the book has loaded, so it starts
          filled in with the book's current details. */}
      {book && (
        <BookForm
          initialValues={toBookFormValues(book)}
          submitLabel="Save changes"
          isSubmitting={updateBook.isPending}
          onSubmit={handleSubmit}
          onCancel={() => navigate(`/books/${book.id}`)}
        />
      )}
    </>
  );
}

export default BookEditPage;
