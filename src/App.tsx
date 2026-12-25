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
import './app.css';

interface ProductListProps {
  products: Product[];
  onAdd: (id: number) => void;
}

function ProductList({ products, onAdd }: ProductListProps) {
  return (
    <section aria-label="Products">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Curated essentials</p>
          <h2>Products</h2>
        </div>
        <span className="product-count">{products.length} items</span>
      </div>
      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.title} />
            </div>
            <div className="product-content">
              <p className="product-category">{product.category}</p>
              <h3>{product.title}</h3>
              <div className="product-footer">
                <p className="product-price">${product.price.toFixed(2)}</p>
                <button className="add-button" type="button" onClick={() => onAdd(product.id)}>
                  Add to cart
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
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
    <aside aria-label="Cart summary" className="cart-row">
      <div className="cart-panel">
        <div className="cart-heading">
          <div>
            <p className="eyebrow">Your order</p>
            <h2>Cart</h2>
          </div>
          <span className="cart-count">{itemCount}</span>
        </div>
        {items.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <div className="cart-items">
            {items.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.product.image} alt="" />
                <div className="cart-item-details">
                  <h3>{item.product.title}</h3>
                  <p className="cart-subtotal">${item.subtotal.toFixed(2)}</p>
                  <div className="cart-controls">
                    <label>
                      <span>Qty</span>
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(event) => onQuantityChange(item.id, Number(event.target.value))}
                      />
                    </label>
                    <button type="button" onClick={() => onRemove(item.id)}>
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
        <div className="cart-total">
          <span>Total</span>
          <strong>${total.toFixed(2)}</strong>
        </div>
      </div>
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
    <div className="app-shell">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Mini-shop home">
          <span className="brand-mark">M</span>
          <span>Mini-shop</span>
        </a>
        <div className="header-cart" aria-label={`${cartItemCount} items in cart`}>
          <span>Cart</span>
          <strong>{cartItemCount}</strong>
        </div>
      </header>

      <main className="shop-layout">
        <div className="catalog">
          {productsStatus === 'loading' && <p className="status-message">Loading products...</p>}
          {productsStatus === 'failed' && (
            <p className="status-message" role="alert">
              {productsError}
            </p>
          )}
          {productsStatus === 'succeeded' && (
            <ProductList products={products} onAdd={(id) => dispatch(addItem(id))} />
          )}
        </div>

        <CartSummary
          items={cartDetails}
          itemCount={cartItemCount}
          total={cartTotal}
          onQuantityChange={(id, quantity) => dispatch(setQuantity({ id, quantity }))}
          onRemove={(id) => dispatch(removeItem(id))}
        />
      </main>
    </div>
  );
}
