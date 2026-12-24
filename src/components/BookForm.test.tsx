import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import BookForm from './BookForm.tsx';

function renderForm() {
  const onSubmit = vi.fn();
  render(
    <BookForm
      submitLabel="Add book"
      isSubmitting={false}
      onSubmit={onSubmit}
      onCancel={vi.fn()}
    />,
  );
  return { onSubmit, user: userEvent.setup() };
}

describe('BookForm', () => {
  it('shows field errors and disables submit when an empty form is sent', async () => {
    const { onSubmit, user } = renderForm();

    await user.click(screen.getByRole('button', { name: 'Add book' }));

    expect(screen.getByText('Enter the book title.')).toBeInTheDocument();
    expect(screen.getByLabelText('Title')).toHaveAttribute('aria-invalid', 'true');
    expect(screen.getByRole('button', { name: 'Add book' })).toBeDisabled();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('sends typed data when the form is filled in correctly', async () => {
    const { onSubmit, user } = renderForm();

    await user.type(screen.getByLabelText('Title'), 'Test Book');
    await user.type(screen.getByLabelText('Author'), 'Ann Tester');
    await user.type(screen.getByLabelText(/ISBN/), '9781234567897');
    await user.selectOptions(screen.getByLabelText('Genre'), 'Mystery');
    await user.type(screen.getByLabelText('Year published'), '2001');
    await user.type(screen.getByLabelText('Description'), 'A book made for testing.');
    await user.click(screen.getByRole('button', { name: 'Add book' }));

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({ title: 'Test Book', genre: 'Mystery', publishedYear: 2001 }),
    );
  });
});
