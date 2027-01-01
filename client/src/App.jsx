import { useEffect, useRef, useState } from 'react';
import AdminDashboard from './AdminDashboard.jsx';
import ChatWidget from './ChatWidget.jsx';
import { WishlistPage } from './MarketplaceFeatures.jsx';
import SellerDashboard from './SellerDashboard.jsx';
import { createOrder, getMe, getProducts, login, requestSellerRole, signup } from './api.js';
import AuthModal from './components/AuthModal.jsx';
import Footer, { NewsletterAndPanels } from './components/Footer.jsx';
import InfoPanelModal from './components/InfoPanelModal.jsx';
import Navbar from './components/Navbar.jsx';
import ProductCard from './components/ProductCard.jsx';
import ProductModal from './components/ProductModal.jsx';
import SellFormModal from './components/SellFormModal.jsx';
import {
  homeFeaturedProductNames,
  kidsCategories,
  menCategories,
  products,
  slides,
  womenCategories,
} from './data/catalog.js';
import CartPage from './pages/CartPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import CommunityPage from './pages/CommunityPage.jsx';
import HowItWorksPage from './pages/HowItWorksPage.jsx';
import {
  collectionRouteForProduct,
  normaliseSearchText,
  productFromUrl,
  productSearchText,
  routeStateFromPath,
} from './utils/productHelpers.js';

import './App.css';
import './product-modal.css';
import './product-navigation.css';
import './sell-form.css';
import './community-panel.css';
import './how-page.css';
import './mobile-responsive.css';
import './storefront-refresh.css';

const VALUE_MESSAGES = [
  'Give Clothes A New Story',
  'Selected styles up to 20% off',
  'Free delivery in Dhaka over ৳ 1,500',
  'Gently Used & Ready To Wear',
  'Selected styles up to 20% off',
  'Eco-Conscious Closet',
];

function App() {
  const initialRoute = useRef(routeStateFromPath()).current;
  const [page, setPage] = useState(initialRoute.page);
  const [collectionStyle, setCollectionStyle] = useState(initialRoute.collectionStyle);
  const [traditionalType, setTraditionalType] = useState(initialRoute.traditionalType);
  const [womenCategoryPage, setWomenCategoryPage] = useState(initialRoute.womenCategoryPage);
  const [menCategoryPage, setMenCategoryPage] = useState(initialRoute.menCategoryPage);
  const [kidsCategoryPage, setKidsCategoryPage] = useState(initialRoute.kidsCategoryPage);
  const [slide, setSlide] = useState(0);
  const [signInOpen, setSignInOpen] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [authLoading, setAuthLoading] = useState(false);
  const [user, setUser] = useState(null);
  const [sellerMessage, setSellerMessage] = useState('');
  const [authError, setAuthError] = useState('');
  const [apiProducts, setApiProducts] = useState([]);
  const [orderError, setOrderError] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(initialRoute.product || productFromUrl());
  const [imageZoomed, setImageZoomed] = useState(false);
  const [cartItems, setCartItems] = useState([]);
  const [favouriteNames, setFavouriteNames] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem('retrofit-favourites') || '[]');
    } catch {
      return [];
    }
  });
  const [orderReference, setOrderReference] = useState('');
  const [orderPaymentMethod, setOrderPaymentMethod] = useState('cash');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [infoPanel, setInfoPanel] = useState(null);
  const [newsletterMessage, setNewsletterMessage] = useState('');
  const [sellFormOpen, setSellFormOpen] = useState(false);
  const [sellFormSubmitted, setSellFormSubmitted] = useState(false);
  const restoringHistory = useRef(false);

  const activeSlide = slides[slide];
  const fetchApiProducts = () => getProducts().then(setApiProducts).catch(() => {});

  useEffect(() => {
    fetchApiProducts();
  }, []);

  useEffect(() => {
    if (selectedProduct || !window.location.pathname.startsWith('/product/')) return;
    const found = productFromUrl(apiProducts);
    if (!found) return;
    const route = collectionRouteForProduct(found).state;
    setPage(route.page);
    setCollectionStyle(route.collectionStyle);
    setTraditionalType(route.traditionalType);
    setWomenCategoryPage(false);
    setMenCategoryPage(false);
    setKidsCategoryPage(false);
    setSelectedProduct(found);
  }, [apiProducts, selectedProduct]);

  const allProducts = [...apiProducts, ...products].filter((product, index, list) => {
    const key = (product.name || '').trim().toLowerCase();
    return key && list.findIndex((item) => (item.name || '').trim().toLowerCase() === key) === index;
  });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) getMe(token).then(setUser).catch(() => localStorage.removeItem('token'));
  }, []);

  const handleAdminLogin = async (event) => {
    event.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const values = new FormData(event.currentTarget);
    try {
      const data =
        authMode === 'signup'
          ? await signup({
              name: values.get('name'),
              email: values.get('email'),
              password: values.get('password'),
              sellerRequest: values.get('sellerRequest') === 'on',
            })
          : await login({ email: values.get('email'), password: values.get('password') });
      localStorage.setItem('token', data.token);
      setUser(data);
      setSignInOpen(false);
      setAuthMode('signin');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSellerRequest = async () => {
    try {
      const nextUser = await requestSellerRole(localStorage.getItem('token'));
      setUser(nextUser);
      setSellerMessage('Your seller access request has been sent to the admin.');
    } catch (error) {
      setSellerMessage(error.message);
    }
  };

  useEffect(() => {
    const refreshFavourites = () => {
      try {
        setFavouriteNames(JSON.parse(window.localStorage.getItem('retrofit-favourites') || '[]'));
      } catch {
        setFavouriteNames([]);
      }
    };
    window.addEventListener('retrofit-favourites-updated', refreshFavourites);
    return () => window.removeEventListener('retrofit-favourites-updated', refreshFavourites);
  }, []);

  useEffect(() => {
    if (page !== 'HowItWorks') return;
    const handoverImage = document.querySelector('img[src*="photo-1521337581100"]');
    if (handoverImage) {
      handoverImage.src =
        'https://fingu.ru/upload/medialibrary/04c/zlaiecl0mm3mjup4xw04b3nuibysiuor/market-02_793%D1%85529.jpg';
      handoverImage.alt = 'Two people handing over a box of folded clothes';
    }
  }, [page]);

  useEffect(() => {
    if (!sellFormOpen) return;
    const photoInput = document.querySelector('.sell-request-form input[type="file"]');
    const validatePhotoSize = () => {
      const photo = photoInput?.files?.[0];
      photoInput?.setCustomValidity(
        photo && photo.size > 1024 * 1024 * 1024 ? 'Please choose a photo that is 1 GB or smaller.' : ''
      );
    };
    photoInput?.addEventListener('change', validatePhotoSize);
    return () => photoInput?.removeEventListener('change', validatePhotoSize);
  }, [sellFormOpen]);

  const searchTokens = normaliseSearchText(searchTerm).split(' ').filter(Boolean);
  const searchResults =
    searchTokens.length === 0
      ? []
      : allProducts.filter((product) => {
          const searchableProduct = productSearchText(product);
          return searchTokens.every((token) => searchableProduct.includes(token));
        });

  const collectionLinkLabel =
    activeSlide.group === 'Kids' ? 'View kids’ wear' : `View ${activeSlide.group.toLowerCase()}’s wear`;
  const collectionProducts =
    page === 'Favourites'
      ? allProducts.filter((product) => favouriteNames.includes(product.name))
      : page === 'Home'
        ? allProducts.filter((product) => product.group === activeSlide.group)
        : allProducts.filter(
            (product) =>
              product.group === page &&
              (collectionStyle === 'All clothing' || product.style === collectionStyle) &&
              (!traditionalType || product.type === traditionalType)
          );
  const featuredNames = homeFeaturedProductNames[activeSlide.group];
  const shownProducts =
    page === 'Home' && featuredNames
      ? featuredNames.map((name) => allProducts.find((product) => product.name === name)).filter(Boolean)
      : page === 'Home'
        ? collectionProducts.slice(0, 4)
        : collectionProducts;

  const saveHistory = (state, path) => window.history.pushState(state, '', path);

  const navigateSimple = (newPage, path) => {
    const state = {
      page: newPage,
      collectionStyle: 'All clothing',
      traditionalType: '',
      womenCategoryPage: false,
      menCategoryPage: false,
      kidsCategoryPage: false,
    };
    saveHistory(state, path);
    setPage(newPage);
    setWomenCategoryPage(false);
    setMenCategoryPage(false);
    setKidsCategoryPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPage = (newPage) => {
    const state = {
      page: newPage,
      collectionStyle: newPage === 'Women' ? 'Traditional' : 'All clothing',
      traditionalType: '',
      womenCategoryPage: newPage === 'Women',
      menCategoryPage: newPage === 'Men',
      kidsCategoryPage: newPage === 'Kids',
    };
    saveHistory(state, newPage === 'Home' ? '/' : `/${newPage.toLowerCase()}`);
    setPage(state.page);
    setCollectionStyle(state.collectionStyle);
    setTraditionalType(state.traditionalType);
    setWomenCategoryPage(state.womenCategoryPage);
    setMenCategoryPage(state.menCategoryPage);
    setKidsCategoryPage(state.kidsCategoryPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToWomenCollection = (style, type = '') => {
    const state = {
      page: 'Women',
      collectionStyle: style,
      traditionalType: type,
      womenCategoryPage: false,
      menCategoryPage: false,
      kidsCategoryPage: false,
    };
    saveHistory(state, `/women/${encodeURIComponent(type || style)}`);
    setPage(state.page);
    setCollectionStyle(state.collectionStyle);
    setTraditionalType(state.traditionalType);
    setWomenCategoryPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToCategoryCollection = (group, type) => {
    const state = {
      page: group,
      collectionStyle: 'All clothing',
      traditionalType: type,
      womenCategoryPage: false,
      menCategoryPage: false,
      kidsCategoryPage: false,
    };
    saveHistory(state, `/${group.toLowerCase()}/${encodeURIComponent(type)}`);
    setPage(state.page);
    setCollectionStyle(state.collectionStyle);
    setTraditionalType(state.traditionalType);
    setMenCategoryPage(false);
    setKidsCategoryPage(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToSelectedProductCollection = (product) => {
    setSelectedProduct(null);
    setImageZoomed(false);
    if (product.group === 'Women') return goToWomenCollection(product.style, product.type || '');
    if (product.type) return goToCategoryCollection(product.group, product.type);
    return goToPage(product.group);
  };

  const goBackToCategories = () => {
    setTraditionalType('');
    if (page === 'Women') setWomenCategoryPage(true);
    if (page === 'Men') setMenCategoryPage(true);
    if (page === 'Kids') setKidsCategoryPage(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (product) => {
    setCartItems((items) => {
      const existing = items.find((item) => item.product.name === product.name);
      return existing
        ? items.map((item) => (item.product.name === product.name ? { ...item, quantity: item.quantity + 1 } : item))
        : [...items, { product, quantity: 1 }];
    });
    setSelectedProduct(null);
    setImageZoomed(false);
    navigateSimple('Cart', '/cart');
  };

  const changeCartQuantity = (productName, quantity) =>
    setCartItems((items) =>
      quantity < 1
        ? items.filter((item) => item.product.name !== productName)
        : items.map((item) => (item.product.name === productName ? { ...item, quantity } : item))
    );

  const removeFromCart = (productName) =>
    setCartItems((items) => items.filter((item) => item.product.name !== productName));

  const placeOrder = async (payload) => {
    setOrderError('');
    setPlacingOrder(true);
    try {
      const order = await createOrder(payload, localStorage.getItem('token'));
      setOrderReference(order.orderReference);
      setOrderPaymentMethod(order.paymentMethod);
      setCartItems([]);
      navigateSimple('OrderSuccess', '/order-confirmed');
    } catch (error) {
      setOrderError(error.message || 'Could not place your order.');
      throw error;
    } finally {
      setPlacingOrder(false);
    }
  };

  const changeSlide = (direction) => setSlide((current) => (current + direction + slides.length) % slides.length);

  useEffect(() => {
    if (page !== 'Home') return undefined;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 4000);
    return () => window.clearInterval(timer);
  }, [page]);

  useEffect(() => {
    if (selectedProduct) {
      document.title = selectedProduct.name;
      return;
    }
    if (['Women', 'Men', 'Kids'].includes(page)) {
      const collectionName = traditionalType || (collectionStyle !== 'All clothing' ? collectionStyle : '');
      document.title = collectionName ? `${page} Clothing | ${collectionName}` : `${page} Clothing`;
      return;
    }
    document.title = page === 'Cart' ? 'Shopping Cart | RetroFit' : page === 'Checkout' ? 'Checkout | RetroFit' : 'RetroFit';
  }, [page, collectionStyle, traditionalType, selectedProduct]);

  useEffect(() => {
    const restorePage = (state) => {
      restoringHistory.current = true;
      if (!state) {
        const route = routeStateFromPath();
        setPage(route.page);
        setCollectionStyle(route.collectionStyle);
        setTraditionalType(route.traditionalType);
        setWomenCategoryPage(route.womenCategoryPage);
        setMenCategoryPage(route.menCategoryPage);
        setKidsCategoryPage(route.kidsCategoryPage);
        setSelectedProduct(route.product);
        return;
      }
      setPage(state.page || 'Home');
      setCollectionStyle(state.collectionStyle || 'All clothing');
      setTraditionalType(state.traditionalType || '');
      setWomenCategoryPage(Boolean(state.womenCategoryPage));
      setMenCategoryPage(Boolean(state.menCategoryPage));
      setKidsCategoryPage(Boolean(state.kidsCategoryPage));
      setSelectedProduct(state.productName ? products.find((product) => product.name === state.productName) || null : null);
    };
    const onPopState = (event) => restorePage(event.state);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!selectedProduct || restoringHistory.current) {
      restoringHistory.current = false;
      return;
    }
    const productPath = `/product/${encodeURIComponent(selectedProduct.name)}`;
    if (window.location.pathname.startsWith('/product/') && !window.history.state) {
      const { state: parentState, path: parentPath } = collectionRouteForProduct(selectedProduct);
      const categoryState = {
        page: selectedProduct.group,
        collectionStyle: selectedProduct.group === 'Women' ? 'Traditional' : 'All clothing',
        traditionalType: '',
        womenCategoryPage: selectedProduct.group === 'Women',
        menCategoryPage: selectedProduct.group === 'Men',
        kidsCategoryPage: selectedProduct.group === 'Kids',
      };
      const homeState = {
        page: 'Home',
        collectionStyle: 'All clothing',
        traditionalType: '',
        womenCategoryPage: false,
        menCategoryPage: false,
        kidsCategoryPage: false,
      };
      window.history.replaceState(homeState, '', '/');
      saveHistory(categoryState, `/${selectedProduct.group.toLowerCase()}`);
      saveHistory(parentState, parentPath);
      saveHistory({ ...parentState, productName: selectedProduct.name }, productPath);
      return;
    }
    saveHistory(
      { page, collectionStyle, traditionalType, womenCategoryPage, menCategoryPage, kidsCategoryPage, productName: selectedProduct.name },
      productPath
    );
  }, [selectedProduct]);

  const closeProductDetails = () =>
    window.location.pathname.startsWith('/product/') ? window.history.back() : setSelectedProduct(null);

  return (
    <>
      <Navbar
        page={page}
        user={user}
        searchOpen={searchOpen}
        setSearchOpen={setSearchOpen}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        searchTokens={searchTokens}
        searchResults={searchResults}
        favouriteNames={favouriteNames}
        cartItems={cartItems}
        goToPage={goToPage}
        goToHowItWorks={() => navigateSimple('HowItWorks', '/how-it-works')}
        goToCommunity={() => navigateSimple('Community', '/community')}
        goToFavourites={() => navigateSimple('Favourites', '/favourites')}
        goToCart={() => navigateSimple('Cart', '/cart')}
        onOpenSignIn={() => setSignInOpen(true)}
        onSignOut={() => {
          localStorage.removeItem('token');
          setUser(null);
          setSellerMessage('');
          if (page === 'Admin' || page === 'Seller') goToPage('Home');
        }}
        onSelectSearchProduct={(product) => {
          setSelectedProduct(product);
          setImageZoomed(false);
          setSearchOpen(false);
          setSearchTerm('');
        }}
        onSellerRequest={handleSellerRequest}
        onNavigateSpecial={(targetPage, path) => {
          window.history.pushState({ page: targetPage }, '', path);
          setPage(targetPage);
          window.scrollTo({ top: 0 });
        }}
      />

      <main>
        {sellerMessage && (
          <p className="seller-message" role="status">
            {sellerMessage}
          </p>
        )}
        {page === 'Seller' ? (
          <SellerDashboard onProductsChanged={fetchApiProducts} />
        ) : page === 'Admin' ? (
          <AdminDashboard />
        ) : (
          <>
            {searchTokens.length > 0 && (
              <section className="search-page" id="search-results-page">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">SEARCH RESULTS</p>
                    <h2>
                      {searchResults.length} {searchResults.length === 1 ? 'product' : 'products'} for “{searchTerm}”
                    </h2>
                  </div>
                  <button className="clear-search-button" onClick={() => { setSearchTerm(''); setSearchOpen(false); }}>
                    Clear search
                  </button>
                </div>
                {searchResults.length > 0 ? (
                  <div className="product-grid">
                    {searchResults.map((product) => (
                      <ProductCard
                        key={product.name}
                        product={product}
                        onViewProduct={(item) => {
                          setSelectedProduct(item);
                          setImageZoomed(false);
                        }}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="empty-search-results">
                    <h3>No matching products found.</h3>
                    <p>Try another product name, category, brand, size, or material.</p>
                  </div>
                )}
              </section>
            )}

            {page === 'Home' && (
              <section className="hero-section">
                <div className="hero-copy">
                  <p className="eyebrow">{activeSlide.eyebrow}</p>
                  <h1>
                    {activeSlide.titleLead}
                    <br />
                    <em>{activeSlide.titleEmphasis}</em>
                  </h1>
                  <p className="hero-text">{activeSlide.text}</p>
                  <div className="hero-actions">
                    <button
                      className="primary-button"
                      onClick={() => document.querySelector('#collection').scrollIntoView({ behavior: 'smooth' })}
                    >
                      Shop the edit <span>→</span>
                    </button>
                    <button
                      className="text-button"
                      onClick={() => document.querySelector('#collection').scrollIntoView({ behavior: 'smooth' })}
                    >
                      Explore the collection
                    </button>
                  </div>
                  <div className="slider-dots">
                    {slides.map((_, index) => (
                      <button
                        aria-label={`Show slide ${index + 1}`}
                        className={slide === index ? 'selected' : ''}
                        key={index}
                        onClick={() => setSlide(index)}
                      />
                    ))}
                  </div>
                </div>
                <div className="hero-image-wrap">
                  <div className="slider-window">
                    <div className="slider-track" style={{ transform: `translateX(-${slide * 100}%)` }}>
                      {slides.map((item, index) => (
                        <img
                          className={`${item.group.toLowerCase()}-hero-image`}
                          src={item.image}
                          alt={`RetroFit collection ${index + 1}`}
                          key={item.image}
                        />
                      ))}
                    </div>
                  </div>
                  <button className="hero-arrow previous" onClick={() => changeSlide(-1)} aria-label="Previous slide">
                    ‹
                  </button>
                  <button className="hero-arrow next" onClick={() => changeSlide(1)} aria-label="Next slide">
                    ›
                  </button>
                </div>
              </section>
            )}

            <section className="values" aria-label="RetroFit promises">
              <div className="values-track">
                {[...VALUE_MESSAGES, ...VALUE_MESSAGES].map((message, index) => (
                  <p key={`${message}-${index}`}>{message}</p>
                ))}
              </div>
            </section>

            {page === 'Cart' ? (
              <CartPage
                items={cartItems}
                onQuantityChange={changeCartQuantity}
                onRemove={removeFromCart}
                onContinue={() => goToPage('Home')}
                onCheckout={() => navigateSimple('Checkout', '/checkout')}
              />
            ) : page === 'Checkout' ? (
              <CheckoutPage
                items={cartItems}
                onBackToCart={() => navigateSimple('Cart', '/cart')}
                onPlaceOrder={placeOrder}
                onStripeOrderSuccess={(reference) => {
                  setOrderReference(reference);
                  setOrderPaymentMethod('stripe');
                  setCartItems([]);
                  navigateSimple('OrderSuccess', '/order-confirmed');
                }}
                orderError={orderError}
                placingOrder={placingOrder}
              />
            ) : page === 'OrderSuccess' ? (
              <section className="order-success" id="collection">
                <span>✓</span>
                <p className="eyebrow">ORDER PLACED</p>
                <h1>Thank you for your order.</h1>
                <p>
                  Your order reference is <strong>{orderReference}</strong>.{' '}
                  {orderPaymentMethod === 'bkash'
                    ? 'Your bKash payment details are submitted. We’ll verify the payment and contact you to confirm delivery.'
                    : orderPaymentMethod === 'stripe'
                      ? 'Your card payment succeeded. We’ll contact you shortly to confirm delivery.'
                      : 'You’ll pay cash when your order is delivered. We’ll contact you shortly to confirm delivery.'}
                </p>
                <button className="primary-button" onClick={() => goToPage('Home')}>
                  Continue shopping <span>→</span>
                </button>
              </section>
            ) : page === 'Community' ? (
              <CommunityPage onExplore={() => goToPage('Home')} />
            ) : page === 'HowItWorks' ? (
              <HowItWorksPage onExplore={() => goToPage('Home')} />
            ) : page === 'Women' && womenCategoryPage ? (
              <section className="women-categories" id="collection">
                <h1>Shop by category</h1>
                <div className="women-category-grid">
                  {womenCategories.map((category) => (
                    <button
                      className={`women-category-card ${category.name.toLowerCase().replaceAll(' ', '-')}`}
                      key={category.name}
                      onClick={() => goToWomenCollection(category.style, category.type)}
                    >
                      <img src={category.image} alt={category.name} />
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </section>
            ) : page === 'Men' && menCategoryPage ? (
              <section className="women-categories" id="collection">
                <h1>Shop by category</h1>
                <div className="women-category-grid">
                  {menCategories.map((category) => (
                    <button
                      className="women-category-card"
                      key={category.name}
                      onClick={() => goToCategoryCollection('Men', category.type)}
                    >
                      <img src={category.image} alt={category.name} />
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </section>
            ) : page === 'Kids' && kidsCategoryPage ? (
              <section className="women-categories" id="collection">
                <h1>Shop by age</h1>
                <div className="women-category-grid kids-category-grid">
                  {kidsCategories.map((category) => (
                    <button
                      className="women-category-card"
                      key={category.name}
                      onClick={() => goToCategoryCollection('Kids', category.type)}
                    >
                      <img src={category.image} alt={category.name} />
                      <span>{category.name}</span>
                    </button>
                  ))}
                </div>
              </section>
            ) : (
              <section className="shop-section" id="collection">
                <div className="section-heading">
                  <div>
                    <p className="eyebrow">{page === 'Home' ? 'JUST IN' : `${page.toUpperCase()} COLLECTION`}</p>
                    <h2>
                      {page === 'Home'
                        ? `Fresh ${activeSlide.group.toLowerCase()} finds, ready for you.`
                        : page === 'Kids'
                          ? "Kid's clothing collection"
                          : `${page}'s clothing collection`}
                    </h2>
                  </div>
                  {page === 'Home' ? (
                    <button onClick={() => goToPage(activeSlide.group)}>{collectionLinkLabel}</button>
                  ) : (
                    <button className="collection-back-button" onClick={goBackToCategories}>
                      ← Back to categories
                    </button>
                  )}
                </div>
                <div className="product-grid">
                  {shownProducts.map((product) => (
                    <ProductCard
                      key={product.name}
                      product={product}
                      showPrice={page !== 'Home'}
                      onViewProduct={(item) => {
                        setSelectedProduct(item);
                        setImageZoomed(false);
                      }}
                    />
                  ))}
                </div>
              </section>
            )}

            {page === 'Home' && (
              <section className="sell-section">
                <div>
                  <p className="eyebrow">YOUR CLOSET HAS VALUE</p>
                  <h2>Pass it on. Get paid.</h2>
                </div>
                <button
                  className="light-button"
                  type="button"
                  onClick={() => {
                    if (!user) {
                      setAuthMode('signup');
                      setSignInOpen(true);
                      return;
                    }
                    if (user.role === 'seller' || user.role === 'admin') {
                      window.history.pushState({ page: 'Seller' }, '', '/seller');
                      setPage('Seller');
                      return;
                    }
                    handleSellerRequest();
                  }}
                >
                  Start selling <span>→</span>
                </button>
              </section>
            )}

            {page === 'HowItWorks' && (
              <section className="how-page-details">
                <div className="how-page-details-intro">
                  <p className="eyebrow">EVERY STEP, MADE SIMPLE</p>
                  <h2>Thoughtful fashion should feel easy.</h2>
                  <p>
                    Whether you are passing on a piece you have outgrown or looking for something special, RetroFit keeps
                    the experience clear, friendly, and transparent from start to finish.
                  </p>
                </div>
                <div className="how-page-details-grid">
                  <article>
                    <span>FOR SELLERS</span>
                    <h3>Share the details that matter.</h3>
                    <p>
                      Great photos, the correct size, material, and an honest condition note help your item find the
                      right next owner faster. Our review process is designed to keep every listing useful and
                      trustworthy.
                    </p>
                  </article>
                  <article>
                    <span>FOR SHOPPERS</span>
                    <h3>Discover more, spend wisely.</h3>
                    <p>
                      Explore one-of-a-kind pre-loved styles, compare condition information, and choose pieces that fit
                      your wardrobe and budget. Every purchase gives a quality garment a longer life.
                    </p>
                  </article>
                  <article>
                    <span>FOR EVERYONE</span>
                    <h3>Keep fashion in motion.</h3>
                    <p>
                      When an item is no longer right for you, it may be exactly what someone else has been looking for.
                      Together, our small choices make fashion more circular and more meaningful.
                    </p>
                  </article>
                </div>
              </section>
            )}

            <NewsletterAndPanels
              newsletterMessage={newsletterMessage}
              setNewsletterMessage={setNewsletterMessage}
              setInfoPanel={setInfoPanel}
            />
          </>
        )}
      </main>

      <SellFormModal
        open={sellFormOpen}
        submitted={sellFormSubmitted}
        setSubmitted={setSellFormSubmitted}
        onClose={() => setSellFormOpen(false)}
      />

      <Footer goToPage={goToPage} />

      <InfoPanelModal infoPanel={infoPanel} onClose={() => setInfoPanel(null)} goToPage={goToPage} />

      <AuthModal
        open={signInOpen}
        authMode={authMode}
        setAuthMode={setAuthMode}
        authLoading={authLoading}
        authError={authError}
        setAuthError={setAuthError}
        onClose={() => setSignInOpen(false)}
        onSubmit={handleAdminLogin}
      />

      <ProductModal
        product={selectedProduct}
        imageZoomed={imageZoomed}
        setImageZoomed={setImageZoomed}
        onClose={closeProductDetails}
        goToPage={goToPage}
        goToSelectedProductCollection={goToSelectedProductCollection}
        onAddToCart={addToCart}
      />

      <WishlistPage />
      <ChatWidget products={allProducts} />
    </>
  );
}

export default App;
