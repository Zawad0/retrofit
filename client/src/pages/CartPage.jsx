import { getCurrentPrice, getDiscountPercent } from '../promotions.js';
import { formatPrice, numericPrice } from '../utils/productHelpers.js';

export default function CartPage({ items, onQuantityChange, onRemove, onContinue, onCheckout }) {
  const subtotal = items.reduce((total, item) => total + getCurrentPrice(item.product) * item.quantity, 0);
  const savings = items.reduce(
    (total, item) => total + (numericPrice(item.product.price) - getCurrentPrice(item.product)) * item.quantity,
    0
  );
  const shipping = subtotal >= 1500 ? 0 : 100;
  const vat = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + vat;

  return (
    <section className="cart-page" id="collection">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">YOUR BAG</p>
          <h1>Shopping cart</h1>
        </div>
        <button className="text-cart-button" onClick={onContinue}>
          ← Continue shopping
        </button>
      </div>
      {items.length === 0 ? (
        <div className="empty-cart">
          <span>🛍</span>
          <h2>Your cart is empty</h2>
          <p>Add a pre-loved piece and give it a new story.</p>
          <button className="primary-button" onClick={onContinue}>
            Browse the collection <span>→</span>
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {items.map(({ product, quantity }) => (
              <article className="cart-item" key={product.name}>
                <img src={product.image || product.imageUrl} alt={product.name} />
                <div className="cart-item-info">
                  <p className="product-category">
                    {product.group} · {product.type || product.style}
                  </p>
                  <h2>{product.name}</h2>
                  <p>
                    {product.brand} · Size {product.size}
                  </p>
                  <div className="cart-item-price">
                    <strong>৳ {formatPrice(getCurrentPrice(product))}</strong>
                    {getDiscountPercent(product) > 0 && <del>৳ {formatPrice(numericPrice(product.price))}</del>}
                  </div>
                </div>
                <div className="cart-quantity" aria-label={`Quantity for ${product.name}`}>
                  <button
                    onClick={() => onQuantityChange(product.name, quantity - 1)}
                    aria-label={`Decrease ${product.name} quantity`}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => onQuantityChange(product.name, quantity + 1)}
                    aria-label={`Increase ${product.name} quantity`}
                  >
                    +
                  </button>
                </div>
                <p className="cart-item-total">৳ {formatPrice(getCurrentPrice(product) * quantity)}</p>
                <button
                  className="remove-cart-item"
                  onClick={() => onRemove(product.name)}
                  aria-label={`Remove ${product.name}`}
                >
                  ×
                </button>
              </article>
            ))}
          </div>
          <aside className="cart-summary">
            <p className="eyebrow">YOUR ORDER</p>
            <h2>Cart totals</h2>
            <div>
              <p>
                Subtotal <span>৳ {formatPrice(subtotal)}</span>
              </p>
              {savings > 0 && (
                <p className="cart-savings">
                  You save <span>−৳ {formatPrice(savings)}</span>
                </p>
              )}
              <p>
                VAT (5%) <span>৳ {formatPrice(vat)}</span>
              </p>
              <p>
                Shipping <span>{shipping ? `৳ ${formatPrice(shipping)}` : 'Free'}</span>
              </p>
            </div>
            <p className="cart-total">
              Total <strong>৳ {formatPrice(total)}</strong>
            </p>
            <button className="primary-button checkout-button" onClick={onCheckout}>
              Proceed to checkout <span>→</span>
            </button>
            <small>Free delivery in Dhaka on orders over ৳ 1,500.</small>
          </aside>
        </div>
      )}
    </section>
  );
}
