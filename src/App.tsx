import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from './store/hooks';
import { addItem, removeItem, setQuantity } from './store/cartSlice';
import { fetchProductsFromApi } from './store/productsSlice';
import {
  selectCartDetails,
  selectCartItemCount,
  selectCartTotal,
  selectProducts,
} from './store/selectors';
import type { CartDetails } from './store/selectors';
import type { Product } from './types/product';

interface ProductListProps {
  products: Product[];
  onAdd: (id: number) => void;
}

function ProductList({ products, onAdd }: ProductListProps) {
  return (
    <section aria-label="Products">
      <h2>Products</h2>
      {products.map((product) => (
        <article key={product.id}>
          <img src={product.image} alt="" width="120" height="120" />
          <h3>{product.title}</h3>
          <p>${product.price.toFixed(2)}</p>
          <button type="button" onClick={() => onAdd(product.id)}>
            Add to cart
          </button>
        </article>
      ))}
    </section>
  );
}

interface CartSummaryProps {
  items: CartDetails[];
  itemCount: number;
  total: number;
  onQuantityChange: (id: number, quantity: number) => void;
  onRemove: (id: number) => void;
}

function CartSummary({ items, itemCount, total, onQuantityChange, onRemove }: CartSummaryProps) {
  return (
    <aside aria-label="Cart summary">
      <h2>Cart ({itemCount})</h2>
      {items.map((item) => (
        <article key={item.id}>
          <h3>{item.product.title}</h3>
          <label>
            Quantity
            <input
              type="number"
              min="1"
              value={item.quantity}
              onChange={(event) => onQuantityChange(item.id, Number(event.target.value))}
            />
          </label>
          <p>Subtotal: ${item.subtotal.toFixed(2)}</p>
          <button type="button" onClick={() => onRemove(item.id)}>
            Remove
          </button>
        </article>
      ))}
      <p>Total: ${total.toFixed(2)}</p>
    </aside>
  );
}

export function App() {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectProducts);
  const productsStatus = useAppSelector((state) => state.products.status);
  const productsError = useAppSelector((state) => state.products.error);
  const cartDetails = useAppSelector(selectCartDetails);
  const cartItemCount = useAppSelector(selectCartItemCount);
  const cartTotal = useAppSelector(selectCartTotal);

  useEffect(() => {
    dispatch(fetchProductsFromApi());
  }, [dispatch]);

  return (
    <main>
      <h1>Mini-shop</h1>

      {productsStatus === 'loading' && <p>Loading products...</p>}
      {productsStatus === 'failed' && <p role="alert">{productsError}</p>}

      {productsStatus === 'succeeded' && (
        <ProductList products={products} onAdd={(id) => dispatch(addItem(id))} />
      )}

      <CartSummary
        items={cartDetails}
        itemCount={cartItemCount}
        total={cartTotal}
        onQuantityChange={(id, quantity) => dispatch(setQuantity({ id, quantity }))}
        onRemove={(id) => dispatch(removeItem(id))}
      />
    </main>
  );
}
