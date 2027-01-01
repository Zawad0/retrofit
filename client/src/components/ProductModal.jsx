import MarketplaceFeaturePanel from '../MarketplaceFeatures.jsx';
import { getCurrentPrice, getDiscountPercent } from '../promotions.js';
import { formatPrice, hasStandardSizeChart, numericPrice } from '../utils/productHelpers.js';

export default function ProductModal({
  product,
  imageZoomed,
  setImageZoomed,
  onClose,
  goToPage,
  goToSelectedProductCollection,
  onAddToCart,
}) {
  if (!product) return null;
  const discount = getDiscountPercent(product);

  return (
    <div className="product-modal-overlay" role="presentation" onClick={onClose}>
      <section
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-product-modal" onClick={onClose} aria-label="Close product details">
          ×
        </button>
        <button className="product-back-button" onClick={() => window.history.back()}>
          ← Back to collection
        </button>
        <div className="product-modal-image">
          <img
            className={`${product.imageFit === 'contain' ? 'image-contain ' : ''}${imageZoomed ? 'zoomed' : ''}`}
            src={product.image || product.imageUrl}
            alt={product.name}
            onClick={() => setImageZoomed((zoomed) => !zoomed)}
          />
          <button className="image-zoom-button" onClick={() => setImageZoomed((zoomed) => !zoomed)}>
            {imageZoomed ? 'Zoom out' : 'Click image to zoom'}
          </button>
        </div>
        <div className="product-modal-details">
          <nav className="product-breadcrumb" aria-label="Product breadcrumb">
            <button type="button" onClick={() => goToPage(product.group)}>
              {product.group} clothing
            </button>
            <span>/</span>
            <button type="button" onClick={() => goToSelectedProductCollection(product)}>
              {product.type || product.style}
            </button>
            <span>/</span>
            <span aria-current="page">{product.name}</span>
          </nav>
          <p className="eyebrow">
            {product.group.toUpperCase()} · {(product.type || product.style).toUpperCase()}
          </p>
          <h2 id="product-title">{product.name}</h2>
          <p className="product-modal-price">
            {discount > 0 ? (
              <>
                <strong>৳ {formatPrice(getCurrentPrice(product))}</strong>
                <del>৳ {formatPrice(numericPrice(product.price))}</del>
                <span>{discount}% OFF</span>
              </>
            ) : (
              <>৳ {product.price}</>
            )}
          </p>
          <dl>
            <div>
              <dt>Brand</dt>
              <dd>{product.brand}</dd>
            </div>
            <div>
              <dt>Material</dt>
              <dd>{product.material || (product.group === 'Kids' ? 'Soft cotton' : 'Cotton blend')}</dd>
            </div>
            <div>
              <dt>Used for</dt>
              <dd>{product.usedFor || 'Used for 1 month'}</dd>
            </div>
            <div>
              <dt>Condition</dt>
              <dd>{product.condition || 'Good'}</dd>
            </div>
            <div>
              <dt>Size</dt>
              <dd>{hasStandardSizeChart(product) ? 'XS / S / M / L / XL' : product.size}</dd>
            </div>
            {product.group === 'Kids' && (
              <div>
                <dt>Age</dt>
                <dd>{product.age || product.type}</dd>
              </div>
            )}
          </dl>
          <button className="primary-button" onClick={() => onAddToCart(product)}>
            Add to cart <span>→</span>
          </button>
          <MarketplaceFeaturePanel product={product} />
        </div>
      </section>
    </div>
  );
}
