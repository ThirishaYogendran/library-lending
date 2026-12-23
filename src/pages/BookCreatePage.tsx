import { useNavigate } from 'react-router-dom';
import BookForm from '../components/BookForm.tsx';
import ErrorMessage from '../components/ErrorMessage.tsx';
import { useCreateBook } from '../hooks/useBooks.ts';
import { useToastStore } from '../store/toastStore.ts';
import type { BookFormData } from '../types/book.ts';

function BookCreatePage() {
  const navigate = useNavigate();
  const createBook = useCreateBook();
  const showToast = useToastStore((state) => state.showToast);

  const handleSubmit = (data: BookFormData) => {
    createBook.mutate(data, {
      onSuccess: (newBook) => {
        showToast('success', `“${newBook.title}” was added.`);
        navigate(`/books/${newBook.id}`);
      },
    });
  };

  return (
    <>
      <title>Add a book · Library Lending</title>
      <h1>Add a book</h1>
      {createBook.isError && (
        <ErrorMessage
          message={`The book could not be saved. ${createBook.error.message}`}
        />
      )}
      <BookForm
        submitLabel="Add book"
        isSubmitting={createBook.isPending}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/books')}
      />
    </>
  );
}

export default BookCreatePage;
