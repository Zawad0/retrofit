import retrofitLogoLight from '../assets/retrofit-logo-light.svg';

const footerPanels = [
  { key: 'about', label: 'Who we are', image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?auto=format&fit=crop&w=900&q=85' },
  { key: 'categories', label: 'Categories', image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85' },
  { key: 'service', label: 'Customer service', image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85' },
  { key: 'style', label: 'Style guide', image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85' },
  { key: 'more', label: 'More', image: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=900&q=85' },
];

export function NewsletterAndPanels({ newsletterMessage, setNewsletterMessage, setInfoPanel }) {
  return (
    <>
      <section className="newsletter-section" id="newsletter">
        <div className="newsletter-intro">
          <div className="newsletter-title">
            <span aria-hidden="true">✉</span>
            <h2>Stay tuned</h2>
          </div>
          <p>Get fresh finds, styling inspiration and updates from RetroFit.</p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(event) => {
            event.preventDefault();
            setNewsletterMessage('Thanks! You are now subscribed to RetroFit updates.');
            event.currentTarget.reset();
            window.setTimeout(() => setNewsletterMessage(''), 1200);
          }}
        >
          <div className="newsletter-fields">
            <input type="email" aria-label="Email address" placeholder="Enter email address" required />
            <input type="tel" aria-label="Mobile number" placeholder="Enter mobile number" required />
            <button className={newsletterMessage ? 'subscribed' : ''} type="submit">
              Subscribe
            </button>
          </div>
          {newsletterMessage && (
            <p className="newsletter-success" role="status">
              {newsletterMessage}
            </p>
          )}
        </form>
      </section>
      <section className="footer-panels" aria-label="Explore RetroFit">
        {footerPanels.map((panel) => (
          <button
            key={panel.key}
            type="button"
            className="footer-panel"
            onClick={() => setInfoPanel(panel.key)}
            style={{ backgroundImage: `url('${panel.image}')` }}
          >
            <span>{panel.label}</span>
          </button>
        ))}
      </section>
    </>
  );
}

export default function Footer({ goToPage }) {
  return (
    <footer id="how-it-works">
      <div className="footer-main">
        <div className="footer-brand">
          <button className="logo" onClick={() => goToPage('Home')}>
            <img className="brand-logo-image" src={retrofitLogoLight} alt="RetroFit" />
          </button>
          <p>Fashion with a future.</p>
        </div>
        <div className="footer-contact">
          <p>CONTACT</p>
          <a href="mailto:retrofit@gmail.com">retrofit@gmail.com</a>
          <a href="tel:+8801700000000">+880 1700-000000</a>
        </div>
        <div className="footer-follow">
          <p>FOLLOW US</p>
          <div className="social-links" aria-label="Follow RetroFit">
            <a className="facebook" href="https://www.facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.8 21v-8h2.7l.4-3.1h-3.1V8c0-.9.3-1.5 1.6-1.5H17V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.1H7.8V13h2.7v8h3.3Z" />
              </svg>
            </a>
            <a className="instagram" href="https://www.instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.4" cy="6.7" r="1" />
              </svg>
            </a>
            <a className="tiktok" href="https://www.tiktok.com" target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 3c.3 2.3 1.6 3.8 4 4v3.1c-1.5 0-2.9-.5-4-1.4v6.6a5.3 5.3 0 1 1-4.6-5.2v3.1a2.3 2.3 0 1 0 1.5 2.1V3H15Z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 RetroFit. All rights reserved.</p>
      </div>
    </footer>
  );
}
