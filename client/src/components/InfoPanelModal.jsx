import { infoCategoryImages } from '../data/catalog.js';

export default function InfoPanelModal({ infoPanel, onClose, goToPage }) {
  if (!infoPanel) return null;
  const { sareeCategory, menTshirtCategory, kidsPicture } = infoCategoryImages;

  return (
    <div className="info-overlay" role="presentation" onClick={onClose}>
      <section
        className="info-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="info-panel-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-info" onClick={onClose} aria-label="Close information panel">
          ×
        </button>
        {infoPanel === 'about' && (
          <>
            <img
              className="info-hero-image"
              src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=90"
              alt="Friends choosing pre-loved clothing"
            />
            <div className="info-content">
              <p className="eyebrow">FASHION WITH A FUTURE</p>
              <h2 id="info-panel-title">More style. Less waste.</h2>
              <p>
                RetroFit is a thrift-shopping community where pre-loved clothes get a fresh beginning. Sellers can turn
                good-quality pieces they no longer wear into value, while shoppers can discover stylish, affordable
                fashion without stretching their budget.
              </p>
              <p>
                We believe great style should be within reach for students, young professionals, and everyone who wants
                to shop thoughtfully. Every item re-worn is one small step towards a more sustainable wardrobe.
              </p>
            </div>
          </>
        )}
        {infoPanel === 'categories' && (
          <div className="info-content">
            <p className="eyebrow">SHOP YOUR WAY</p>
            <h2 id="info-panel-title">Something for every story.</h2>
            <p>Explore pre-loved fashion chosen for every age and style.</p>
            <div className="info-category-grid">
              <button type="button" onClick={() => { onClose(); goToPage('Women'); }}>
                <img src={sareeCategory} alt="Women's clothing" />
                <span>Women</span>
                <small>Traditional & western finds</small>
              </button>
              <button type="button" onClick={() => { onClose(); goToPage('Men'); }}>
                <img src={menTshirtCategory} alt="Men's clothing" />
                <span>Men</span>
                <small>Everyday & festive styles</small>
              </button>
              <button type="button" onClick={() => { onClose(); goToPage('Kids'); }}>
                <img src={kidsPicture} alt="Kids' clothing" />
                <span>Kids</span>
                <small>Comfort for little adventures</small>
              </button>
            </div>
          </div>
        )}
        {infoPanel === 'service' && (
          <>
            <img
              className="info-hero-image"
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1200&q=90"
              alt="Helpful customer support team"
            />
            <div className="info-content">
              <p className="eyebrow">WE ARE HERE TO HELP</p>
              <h2 id="info-panel-title">Customer service that cares.</h2>
              <p>
                Need help finding the right item, understanding a product, or placing an order? Our friendly support team
                is here to make thrift shopping simple, safe, and enjoyable.
              </p>
              <div className="info-contact-list">
                <a href="mailto:retrofit@gmail.com">Email us: retrofit@gmail.com</a>
                <a href="tel:+8801700000000">Call us: +880 1700-000000</a>
                <span>Available every day, 10:00 AM–8:00 PM</span>
              </div>
            </div>
          </>
        )}
        {infoPanel === 'style' && (
          <>
            <img
              className="info-hero-image"
              src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=90"
              alt="Colourful clothing on a rack"
            />
            <div className="info-content">
              <p className="eyebrow">MAKE IT YOUR OWN</p>
              <h2 id="info-panel-title">Pre-loved, personally styled.</h2>
              <p>
                Mix timeless basics with one statement piece, choose fabrics that feel good, and wear what makes you
                confident. Great style is not about spending more—it is about choosing pieces that tell your story.
              </p>
            </div>
          </>
        )}
        {infoPanel === 'more' && (
          <>
            <img
              className="info-hero-image"
              src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=1200&q=90"
              alt="Thoughtfully arranged clothing collection"
            />
            <div className="info-content">
              <p className="eyebrow">LOOKING AHEAD</p>
              <h2 id="info-panel-title">Our future goal.</h2>
              <p>
                We want RetroFit to grow into Bangladesh's most trusted community for affordable, sustainable
                fashion—where every quality garment can find its next owner instead of going to waste.
              </p>
              <p>
                Our next steps include bringing in more verified sellers, making product discovery easier, creating safer
                buying and selling experiences, and helping more students enjoy stylish fashion at prices that work for
                them.
              </p>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
