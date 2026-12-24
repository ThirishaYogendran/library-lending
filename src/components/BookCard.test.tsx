import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { sampleBooks } from '../test/testData.ts';
import BookCard from './BookCard.tsx';

describe('BookCard', () => {
  it('shows the title as a link to the details page, and the author', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBooks[1]} />
      </MemoryRouter>,
    );

    const link = screen.getByRole('link', { name: 'Emma' });
    expect(link).toHaveAttribute('href', '/books/2');
    expect(screen.getByText('by Jane Austen')).toBeInTheDocument();
    expect(screen.getByText('2 of 2 available')).toBeInTheDocument();
  });

  it('says when all copies are on loan', () => {
    render(
      <MemoryRouter>
        <BookCard book={sampleBooks[0]} />
      </MemoryRouter>,
    );
    expect(screen.getByText('All copies on loan')).toBeInTheDocument();
  });
});
