import retrofitLogo from '../assets/retrofit-logo.svg';

export default function Navbar({
  page,
  user,
  searchOpen,
  setSearchOpen,
  searchTerm,
  setSearchTerm,
  searchTokens,
  searchResults,
  favouriteNames,
  cartItems,
  goToPage,
  goToHowItWorks,
  goToCommunity,
  goToFavourites,
  goToCart,
  onOpenSignIn,
  onSignOut,
  onSelectSearchProduct,
  onSellerRequest,
  onNavigateSpecial,
}) {
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <>
      <div className="topbar">
        <span>
          <strong>Selected finds up to 20% off</strong>
          <i>·</i> Free Dhaka delivery over ৳ 1,500
        </span>
        <a href="tel:+8801700000000">Need help? +880 1700-000000</a>
      </div>
      <header className="navbar">
        <div className="nav-top">
          <button className="logo" onClick={() => goToPage('Home')} aria-label="RetroFit home">
            <img className="brand-logo-image" src={retrofitLogo} alt="RetroFit" />
          </button>
          <p className="brand-tagline">REWEAR · RELOVE · REPEAT</p>
          <div className="nav-actions">
            <div className="search-area">
              <button
                className="search-button"
                onClick={() => setSearchOpen((open) => !open)}
                aria-expanded={searchOpen}
                aria-controls="product-search-results"
                aria-label="Search products"
              >
                ⌕ <span>Search styles</span>
              </button>
              {searchOpen && (
                <div className="search-popover">
                  <div className="search-popover-header">
                    <label htmlFor="product-search">Search every product</label>
                    <button
                      type="button"
                      className="close-search-popover"
                      onClick={() => setSearchOpen(false)}
                      aria-label="Close product search"
                    >
                      ×
                    </button>
                  </div>
                  <input
                    id="product-search"
                    autoFocus
                    value={searchTerm}
                    onChange={(event) => {
                      setSearchTerm(event.target.value);
                      window.requestAnimationFrame(() =>
                        document.querySelector('#search-results-page')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                      );
                    }}
                    onKeyDown={(event) => event.key === 'Escape' && setSearchOpen(false)}
                    placeholder="Search products"
                  />
                  <div className="search-results" id="product-search-results" role="listbox">
                    {searchTokens.length === 0 ? (
                      <p className="no-search-results">Type a product, category, brand, size, or material.</p>
                    ) : searchResults.length > 0 ? (
                      <>
                        <p className="search-result-count">
                          {searchResults.length} matching {searchResults.length === 1 ? 'product' : 'products'}
                        </p>
                        {searchResults.map((product) => (
                          <button
                            type="button"
                            className="search-result"
                            key={product.name}
                            onClick={() => onSelectSearchProduct(product)}
                            role="option"
                          >
                            <img src={product.image || product.imageUrl} alt="" />
                            <span>
                              <strong>{product.name}</strong>
                              <small>
                                {product.group} · {product.type || product.style} · {product.brand}
                              </small>
                            </span>
                          </button>
                        ))}
                      </>
                    ) : (
                      <p className="no-search-results">No matching products found.</p>
                    )}
                  </div>
                </div>
              )}
            </div>
            <button className="wishlist-button" onClick={goToFavourites} aria-label="Open saved favourites">
              ♡{favouriteNames.length > 0 && <span>{favouriteNames.length}</span>}
            </button>
            <button className="cart-nav-button" onClick={goToCart} aria-label="Open shopping cart">
              Cart{cartItems.length > 0 && <span>{cartCount}</span>}
            </button>
            {user ? (
              <button className="login-button" onClick={onSignOut} title={`Signed in as ${user.name} (${user.role})`}>
                Sign out <span>→</span>
              </button>
            ) : (
              <button className="login-button" onClick={onOpenSignIn}>
                Sign in <span>→</span>
              </button>
            )}
          </div>
        </div>
        <nav className="primary-nav">
          <button className={page === 'Home' ? 'active' : ''} onClick={() => goToPage('Home')}>
            Home
          </button>
          <button className={page === 'Women' ? 'active' : ''} onClick={() => goToPage('Women')}>
            Women
          </button>
          <button className={page === 'Men' ? 'active' : ''} onClick={() => goToPage('Men')}>
            Men
          </button>
          <button className={page === 'Kids' ? 'active' : ''} onClick={() => goToPage('Kids')}>
            Kids
          </button>
          <a href="#collection">New arrivals</a>
          <button className={page === 'HowItWorks' ? 'active' : ''} onClick={goToHowItWorks}>
            How it works
          </button>
          <button className={page === 'Community' ? 'active' : ''} type="button" onClick={goToCommunity}>
            Community
          </button>
          {(user?.role === 'seller' || user?.role === 'admin') && (
            <button
              className={page === 'Seller' ? 'active' : ''}
              onClick={() => onNavigateSpecial('Seller', '/seller')}
            >
              Seller dashboard
            </button>
          )}
          {user?.role === 'buyer' && (
            <button disabled={user.sellerRequested} onClick={onSellerRequest}>
              {user.sellerRequested ? 'Seller request pending' : 'Become a seller'}
            </button>
          )}
          {user?.role === 'admin' && (
            <button
              className={page === 'Admin' ? 'active' : ''}
              onClick={() => onNavigateSpecial('Admin', '/admin')}
            >
              Admin
            </button>
          )}
        </nav>
      </header>
    </>
  );
}
