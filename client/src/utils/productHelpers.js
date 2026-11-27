import { products } from '../data/catalog.js';

export const hasStandardSizeChart = (product) =>
  product.group === 'Kids' ||
  product.group === 'Men' ||
  (product.group === 'Women' && ['Salwar Kameez', 'Kurti', 'Tops'].includes(product.type));

export const numericPrice = (price) => Number(String(price).replaceAll(',', ''));

export const formatPrice = (price) => new Intl.NumberFormat('en-BD').format(price);

export const productFromUrl = () => {
  const match = decodeURIComponent(window.location.pathname).match(/^\/product\/(.+)$/);
  return match ? products.find((product) => product.name === decodeURIComponent(match[1])) || null : null;
};

export const openProductInNewTab = (product) =>
  window.open(`${window.location.origin}/product/${encodeURIComponent(product.name)}`, '_blank', 'noopener');

export const collectionRouteForProduct = (product) => {
  const isWomen = product.group === 'Women';
  const state = {
    page: product.group,
    collectionStyle: isWomen ? product.style : 'All clothing',
    traditionalType: product.type || '',
    womenCategoryPage: false,
    menCategoryPage: false,
    kidsCategoryPage: false,
  };
  const path = isWomen
    ? `/women/${encodeURIComponent(product.type || product.style)}`
    : product.type
      ? `/${product.group.toLowerCase()}/${encodeURIComponent(product.type)}`
      : `/${product.group.toLowerCase()}`;
  return { state, path };
};

export const routeStateFromPath = () => {
  const parts = window.location.pathname.split('/').filter(Boolean).map(decodeURIComponent);
  const base = {
    page: 'Home',
    collectionStyle: 'All clothing',
    traditionalType: '',
    womenCategoryPage: false,
    menCategoryPage: false,
    kidsCategoryPage: false,
    product: null,
  };
  if (parts[0] === 'admin') return { ...base, page: 'Admin' };
  if (parts[0] === 'seller') return { ...base, page: 'Seller' };
  if (parts[0] === 'product' && parts[1]) {
    const product = products.find((item) => item.name === parts.slice(1).join('/')) || null;
    return product ? { ...collectionRouteForProduct(product).state, product } : base;
  }
  if (parts[0] === 'cart') return { ...base, page: 'Cart' };
  if (parts[0] === 'favourites') return { ...base, page: 'Favourites' };
  if (parts[0] === 'checkout') return { ...base, page: 'Checkout' };
  if (parts[0] === 'order-confirmed') return { ...base, page: 'OrderSuccess' };
  if (parts[0] === 'how-it-works') return { ...base, page: 'HowItWorks' };
  if (parts[0] === 'community') return { ...base, page: 'Community' };
  if (!['women', 'men', 'kids'].includes(parts[0])) return base;

  const group = `${parts[0][0].toUpperCase()}${parts[0].slice(1)}`;
  if (!parts[1]) {
    return {
      ...base,
      page: group,
      collectionStyle: group === 'Women' ? 'Traditional' : 'All clothing',
      womenCategoryPage: group === 'Women',
      menCategoryPage: group === 'Men',
      kidsCategoryPage: group === 'Kids',
    };
  }

  const category = parts.slice(1).join('/');
  const matchingProduct = products.find(
    (product) => product.group === group && (product.type === category || (group === 'Women' && product.style === category))
  );
  return {
    ...base,
    page: group,
    collectionStyle: group === 'Women' ? matchingProduct?.style || category : 'All clothing',
    traditionalType:
      matchingProduct?.type === category
        ? category
        : group === 'Women' && ['Traditional', 'Western'].includes(category)
          ? ''
          : category,
  };
};

// Keep common Bangla-English clothing spellings together, so a shopper does
// not need to know the exact spelling used in a product title.
export const normaliseSearchText = (value) =>
  String(value || '')
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .replace(/\b(?:sharee|sari|shari)\b/g, 'saree')
    .replace(/\b(?:kamij|kamiz)\b/g, 'kameez')
    .replace(/\bpanjabi\b/g, 'punjabi')
    .replace(/\btshirt\b/g, 't shirt')
    .replace(/\s+/g, ' ')
    .trim();

export const productSearchText = (product) =>
  normaliseSearchText(
    [
      product.name,
      product.group,
      product.style,
      product.type,
      product.brand,
      product.material,
      product.size,
      product.condition,
    ].join(' ')
  );
