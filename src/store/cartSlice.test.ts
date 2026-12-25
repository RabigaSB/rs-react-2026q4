import cartReducer, { addItem, removeItem, setQuantity } from './cartSlice';

describe('cartSlice', () => {
  it('adds a new item and increments an existing item', () => {
    const added = cartReducer(undefined, addItem(7));
    expect(added.items).toEqual([{ id: 7, quantity: 1 }]);

    const incremented = cartReducer(added, addItem(7));
    expect(incremented.items).toEqual([{ id: 7, quantity: 2 }]);
  });

  it('updates quantity and removes an item at quantity zero', () => {
    const withItem = cartReducer(undefined, addItem(7));
    const updated = cartReducer(withItem, setQuantity({ id: 7, quantity: 3 }));
    expect(updated.items).toEqual([{ id: 7, quantity: 3 }]);

    const removed = cartReducer(updated, setQuantity({ id: 7, quantity: 0 }));
    expect(removed.items).toEqual([]);
  });

  it('removes an item by ID', () => {
    const withItem = cartReducer(undefined, addItem(7));
    expect(cartReducer(withItem, removeItem(7)).items).toEqual([]);
  });
});
