import { useState } from 'react';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { createPaymentIntent } from '../api.js';
import { getCurrentPrice } from '../promotions.js';
import { formatPrice, numericPrice } from '../utils/productHelpers.js';

const stripeKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY;
const stripeConfigured = Boolean(stripeKey && !stripeKey.includes('replace_me'));
const stripePromise = stripeConfigured ? loadStripe(stripeKey) : null;

function StripeCardSection({ onReady }) {
  const stripe = useStripe();
  const elements = useElements();
  onReady(stripe, elements);
  return (
    <div className="bkash-payment-panel">
      <p>
        <strong>Pay securely by card (Stripe)</strong>
      </p>
      <div style={{ padding: '12px', background: '#fff', border: '1px solid #d4cfc7', borderRadius: '6px', margin: '10px 0' }}>
        <CardElement options={{ hidePostalCode: true }} />
      </div>
      <small>Your payment is processed by Stripe and confirmed via webhook.</small>
    </div>
  );
}

export default function CheckoutPage({
  items,
  onBackToCart,
  onPlaceOrder,
  onStripeOrderSuccess,
  orderError,
  placingOrder,
}) {
  const [submitError, setSubmitError] = useState('');
  const [stripeBusy, setStripeBusy] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [stripeRefs, setStripeRefs] = useState({ stripe: null, elements: null });
  const [orderReference] = useState(
    () => `RF-${Date.now().toString().slice(-6)}${Math.floor(100 + Math.random() * 900)}`
  );

  const subtotal = items.reduce((total, item) => total + getCurrentPrice(item.product) * item.quantity, 0);
  const savings = items.reduce(
    (total, item) => total + (numericPrice(item.product.price) - getCurrentPrice(item.product)) * item.quantity,
    0
  );
  const shipping = subtotal >= 1500 ? 0 : 100;
  const vat = Math.round(subtotal * 0.05);
  const total = subtotal + shipping + vat;

  const submit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitError('');

    const deliveryDetails = {
      fullName: form.elements.fullName.value,
      mobileNumber: form.elements.mobileNumber.value,
      address: form.elements.address.value,
      city: form.elements.city.value || 'Dhaka',
    };

    if (paymentMethod === 'stripe') {
      if (!stripeRefs.stripe || !stripeRefs.elements) {
        setSubmitError('Stripe is still loading. Please try again.');
        return;
      }
      const cardElement = stripeRefs.elements.getElement(CardElement);
      if (!cardElement) {
        setSubmitError('Enter your card details to continue.');
        return;
      }
      setStripeBusy(true);
      try {
        const intentData = await createPaymentIntent(
          {
            items: items.map(({ product, quantity }) => ({ product: product._id, quantity })),
            deliveryDetails,
          },
          localStorage.getItem('token')
        );
        const result = await stripeRefs.stripe.confirmCardPayment(intentData.clientSecret, {
          payment_method: {
            card: cardElement,
            billing_details: { name: deliveryDetails.fullName },
          },
        });
        if (result.error) throw new Error(result.error.message || 'Card payment failed.');
        if (result.paymentIntent?.status === 'succeeded') {
          onStripeOrderSuccess?.(intentData.orderReference);
        }
      } catch (error) {
        setSubmitError(error.message || 'Could not complete card payment.');
      } finally {
        setStripeBusy(false);
      }
      return;
    }

    try {
      await onPlaceOrder({
        orderReference,
        items: items.map(({ product, quantity }) => ({ product: product._id, quantity })),
        deliveryDetails,
        paymentMethod,
        bkashDetails:
          paymentMethod === 'bkash'
            ? {
                payerNumber: form.elements.payerNumber.value,
                transactionId: form.elements.transactionId.value,
              }
            : undefined,
      });
    } catch (error) {
      setSubmitError(error.message || 'Could not place your order.');
    }
  };

  const isBusy = placingOrder || stripeBusy;
  const bkashMerchant = import.meta.env.VITE_BKASH_MERCHANT_NUMBER || '01700000000 (Demo)';
  const submitDisabled =
    isBusy ||
    (paymentMethod === 'stripe' && !stripeConfigured);

  return (
    <section className="checkout-page" id="collection">
      <div className="cart-heading">
        <div>
          <p className="eyebrow">CHECKOUT</p>
          <h1>Almost yours</h1>
        </div>
        <button className="text-cart-button" onClick={onBackToCart}>
          ← Back to cart
        </button>
      </div>
      <div className="checkout-layout">
        <div>
          <form className="checkout-form" onSubmit={submit}>
            <h2>Delivery details</h2>
            <div className="checkout-fields">
              <label>
                Full name
                <input name="fullName" required placeholder="Your full name" />
              </label>
              <label>
                Mobile number
                <input name="mobileNumber" required type="tel" placeholder="01XXXXXXXXX" />
              </label>
              <label className="full-field">
                Delivery address
                <textarea name="address" required placeholder="House, road, area, city" rows="3" />
              </label>
              <label>
                City
                <input name="city" placeholder="Dhaka" />
              </label>
            </div>
            <h2 className="payment-method-heading">Payment method</h2>
            <div className="payment-method-options">
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={paymentMethod === 'cash'}
                  onChange={() => setPaymentMethod('cash')}
                />{' '}
                Cash on delivery
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="bkash"
                  checked={paymentMethod === 'bkash'}
                  onChange={() => setPaymentMethod('bkash')}
                />{' '}
                bKash
              </label>
              <label>
                <input
                  type="radio"
                  name="paymentMethod"
                  value="stripe"
                  checked={paymentMethod === 'stripe'}
                  onChange={() => setPaymentMethod('stripe')}
                />{' '}
                Card (Stripe)
              </label>
            </div>
            {paymentMethod === 'bkash' && (
              <div className="bkash-payment-panel">
                <p>
                  <strong>Send ৳ {formatPrice(total)} using bKash Merchant Payment</strong>
                </p>
                <p>
                  Merchant number:{' '}
                  <strong>{bkashMerchant}</strong>
                </p>
                <p>
                  Use this order reference: <strong>{orderReference}</strong>
                </p>
                <ol>
                  <li>
                    Open bKash and choose <strong>Payment</strong> (or dial *247# → Merchant Payment).
                  </li>
                  <li>Enter the merchant number and exact total shown above.</li>
                  <li>Use the order reference above as the payment reference. Never share your PIN or verification code.</li>
                  <li>After payment, enter the sender number and TrxID from the bKash confirmation message.</li>
                </ol>
                <div className="checkout-fields">
                  <label>
                    Payment sender bKash number
                    <input
                      name="payerNumber"
                      type="tel"
                      required={paymentMethod === 'bkash'}
                      inputMode="numeric"
                      pattern="01[3-9][0-9]{8}"
                      placeholder="01XXXXXXXXX"
                    />
                  </label>
                  <label>
                    Transaction ID (TrxID)
                    <input
                      name="transactionId"
                      required={paymentMethod === 'bkash'}
                      autoComplete="off"
                      pattern="[A-Za-z0-9-]{6,30}"
                      placeholder="e.g. 8A1B2C3D4E"
                    />
                  </label>
                </div>
                <small>We’ll verify the payment before confirming your order.</small>
              </div>
            )}
            {paymentMethod === 'stripe' &&
              (stripePromise ? (
                <Elements stripe={stripePromise}>
                  <StripeCardSection
                    onReady={(stripe, elements) => {
                      if (stripe && elements && (stripeRefs.stripe !== stripe || stripeRefs.elements !== elements)) {
                        setStripeRefs({ stripe, elements });
                      }
                    }}
                  />
                </Elements>
              ) : (
                <div className="bkash-payment-panel">
                  <p>
                    <strong>Stripe is not configured</strong>
                  </p>
                  <small>Set VITE_STRIPE_PUBLISHABLE_KEY in client/.env to enable card payments.</small>
                </div>
              ))}
            {(orderError || submitError) && (
              <p className="auth-error" role="alert">
                {orderError || submitError}
              </p>
            )}
            <button className="primary-button place-order-button" type="submit" disabled={submitDisabled}>
              {isBusy
                ? 'Processing…'
                : paymentMethod === 'bkash'
                  ? 'Submit bKash payment'
                  : paymentMethod === 'stripe'
                    ? `Pay ৳ ${formatPrice(total)}`
                    : 'Buy now'}{' '}
              <span>→</span>
            </button>
          </form>
        </div>
        <aside className="cart-summary checkout-summary">
          <p className="eyebrow">FINAL CHECK</p>
          <h2>Order summary</h2>
          {items.map(({ product, quantity }) => (
            <p key={product.name}>
              {product.name} <span>×{quantity}</span>
            </p>
          ))}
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
              VAT <span>৳ {formatPrice(vat)}</span>
            </p>
            <p>
              Shipping <span>{shipping ? `৳ ${formatPrice(shipping)}` : 'Free'}</span>
            </p>
          </div>
          <p className="cart-total">
            Total <strong>৳ {formatPrice(total)}</strong>
          </p>
        </aside>
      </div>
    </section>
  );
}
