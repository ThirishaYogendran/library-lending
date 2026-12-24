import { describe, expect, it } from 'vitest';
import { sampleBooks } from '../test/testData.ts';
import { filterBooks, paginate } from './filterBooks.ts';

describe('filterBooks', () => {
  it('finds books by author, ignoring upper and lower case', () => {
    const result = filterBooks(sampleBooks, { search: 'AUSTEN', genre: 'All', sort: 'title' });
    expect(result.map((book) => book.title)).toEqual(['Emma']);
  });

  it('filters by genre', () => {
    const result = filterBooks(sampleBooks, { search: '', genre: 'Horror', sort: 'title' });
    expect(result).toHaveLength(1);
    expect(result[0].title).toBe('Dracula');
  });

  it('sorts newest first', () => {
    const result = filterBooks(sampleBooks, { search: '', genre: 'All', sort: 'year-newest' });
    expect(result.map((book) => book.publishedYear)).toEqual([1897, 1895, 1815]);
  });
});

describe('paginate', () => {
  it('returns only the items for the requested page', () => {
    expect(paginate([1, 2, 3, 4, 5], 2, 2)).toEqual([3, 4]);
  });
});
