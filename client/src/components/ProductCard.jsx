import { WishlistButton } from '../MarketplaceFeatures.jsx';
import { getCurrentPrice, getDiscountPercent } from '../promotions.js';
import { formatPrice, numericPrice, openProductInNewTab } from '../utils/productHelpers.js';

export default function ProductCard({ product, showPrice = true, onViewProduct }) {
  const handleView = () => (onViewProduct ? onViewProduct(product) : openProductInNewTab(product));
  const discount = getDiscountPercent(product);
  const imageClass =
    product.imageFit === 'contain'
      ? 'image-contain'
      : product.imagePosition === 'lower'
        ? 'image-lower'
        : '';

  return (
    <article className={`product-card ${discount ? 'has-sale' : ''}`}>
      <div
        className="product-image"
        role="button"
        tabIndex="0"
        onClick={handleView}
        onKeyDown={(event) => event.key === 'Enter' && handleView()}
      >
        <img className={imageClass} src={product.image || product.imageUrl} alt={product.name} />
        {discount > 0 && (
          <span className="product-sale-badge">
            <span>Special price</span>
            {discount}% OFF
          </span>
        )}
        <WishlistButton product={product} />
      </div>
      <div className="product-details">
        <div>
          <p className="product-category">{product.group}</p>
          <h3>{product.name}</h3>
          <p>{product.brand}</p>
        </div>
        {showPrice && (
          <div className="product-prices">
            <strong>৳ {formatPrice(getCurrentPrice(product))}</strong>
            {discount > 0 && <del>৳ {formatPrice(numericPrice(product.price))}</del>}
          </div>
        )}
      </div>
      <button className="view-product-button" onClick={handleView}>
        {discount > 0 ? 'Shop sale' : 'View product'} <span>→</span>
      </button>
    </article>
  );
}
