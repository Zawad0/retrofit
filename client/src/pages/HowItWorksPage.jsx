export default function HowItWorksPage({ onExplore }) {
  return (
    <section className="how-it-works-page">
      <div className="how-page-hero">
        <div>
          <p className="eyebrow">HOW RETROFIT WORKS</p>
          <h1>
            Great style gets
            <br />
            <em>another chance.</em>
          </h1>
          <p>We make it easy to give quality clothes a second life—from your closet to someone new.</p>
          <button className="primary-button" onClick={onExplore}>
            Explore RetroFit <span>→</span>
          </button>
        </div>
        <img
          src="https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=1200&q=90"
          alt="Colourful pre-loved clothing on a rail"
        />
      </div>
      <div className="how-page-steps">
        <article>
          <img
            src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=85"
            alt="Seller preparing clothes"
          />
          <div>
            <span>01</span>
            <h2>Choose & list</h2>
            <p>
              Pick the clothes you no longer wear but someone else will love. Add honest photos, size, condition and your
              preferred price.
            </p>
          </div>
        </article>
        <article>
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85"
            alt="RetroFit reviewing a clothing listing"
          />
          <div>
            <span>02</span>
            <h2>We review with care</h2>
            <p>
              Our team checks the listing details, helps keep product information clear, and makes every item easy for
              buyers to understand.
            </p>
          </div>
        </article>
        <article>
          <img
            src="https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=900&q=85"
            alt="Friends shopping together"
          />
          <div>
            <span>03</span>
            <h2>Shop with confidence</h2>
            <p>
              Buyers can browse curated styles, see transparent condition details, and find quality pieces at an
              affordable price.
            </p>
          </div>
        </article>
        <article>
          <img
            src="https://images.unsplash.com/photo-1521337581100-8ca9a73a5f79?auto=format&fit=crop&w=900&q=85"
            alt="Carefully packed clothing delivery"
          />
          <div>
            <span>04</span>
            <h2>We coordinate the rest</h2>
            <p>
              After an item sells, we keep seller and buyer informed and manage the handover so every order feels smooth
              and secure.
            </p>
          </div>
        </article>
      </div>
      <div className="how-page-promise">
        <p className="eyebrow">THE RETROFIT PROMISE</p>
        <h2>
          Less waste. More style.
          <br />
          A better story for every piece.
        </h2>
        <p>We bring together sellers, shoppers and thoughtfully chosen clothes in one friendly, transparent space.</p>
      </div>
    </section>
  );
}
