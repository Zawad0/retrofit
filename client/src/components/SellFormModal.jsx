export default function SellFormModal({ open, submitted, setSubmitted, onClose }) {
  if (!open) return null;

  return (
    <div className="sell-form-overlay" role="presentation" onClick={onClose}>
      <section
        className="sell-form-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="sell-form-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-sell-form" type="button" onClick={onClose} aria-label="Close sell form">
          ×
        </button>
        {submitted ? (
          <div className="sell-form-success" role="status">
            <span>✓</span>
            <h2 id="sell-form-title">Request submitted!</h2>
            <p>Thanks for sharing your item. We’ll contact you by email or phone after reviewing the details.</p>
            <button className="primary-button" type="button" onClick={onClose}>
              Done <span>→</span>
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow">SELL WITH RETROFIT</p>
            <h2 id="sell-form-title">Tell us about your item</h2>
            <p className="sell-form-note">Complete these details and we’ll help your item find its next home.</p>
            <form
              className="sell-request-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(true);
              }}
            >
              <label>
                <span>1. What would you like to sell?</span>
                <input type="text" placeholder="Write the product name" required />
              </label>
              <label>
                <span>2. Upload a product photo</span>
                <input type="file" accept="image/*" required />
              </label>
              <label>
                <span>3. How long have you used it?</span>
                <select required defaultValue="">
                  <option value="" disabled>
                    Select duration
                  </option>
                  <option>Less than 1 month</option>
                  <option>1–3 months</option>
                  <option>3–6 months</option>
                  <option>More than 6 months</option>
                </select>
              </label>
              <label>
                <span>4. What price would you like?</span>
                <input type="number" min="1" inputMode="numeric" placeholder="Enter amount in ৳" required />
              </label>
              <label>
                <span>5. Your Gmail address</span>
                <input type="email" placeholder="you@gmail.com" required />
              </label>
              <label>
                <span>6. Your phone number</span>
                <input type="tel" inputMode="tel" placeholder="01XXXXXXXXX" pattern="01[0-9]{9}" required />
              </label>
              <button className="primary-button" type="submit">
                Submit request <span>→</span>
              </button>
            </form>
          </>
        )}
      </section>
    </div>
  );
}
