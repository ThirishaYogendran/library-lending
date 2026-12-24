import { beforeEach, describe, expect, it } from 'vitest';
import { MAX_BASKET_SIZE, useBasketStore } from './basketStore.ts';

describe('basketStore', () => {
  beforeEach(() => {
    useBasketStore.getState().clearBasket();
  });

  it('adds and removes books', () => {
    const { addToBasket, removeFromBasket } = useBasketStore.getState();
    addToBasket(1);
    addToBasket(2);
    removeFromBasket(1);
    expect(useBasketStore.getState().bookIds).toEqual([2]);
  });

  it('does not add the same book twice or go over the limit', () => {
    const { addToBasket } = useBasketStore.getState();
    addToBasket(1);
    addToBasket(1);
    for (let id = 2; id <= MAX_BASKET_SIZE + 3; id++) addToBasket(id);
    expect(useBasketStore.getState().bookIds).toHaveLength(MAX_BASKET_SIZE);
    expect(new Set(useBasketStore.getState().bookIds).size).toBe(MAX_BASKET_SIZE);
  });
});
