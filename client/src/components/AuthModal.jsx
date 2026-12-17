export default function AuthModal({
  open,
  authMode,
  setAuthMode,
  authLoading,
  authError,
  setAuthError,
  onClose,
  onSubmit,
}) {
  if (!open) return null;

  return (
    <div className="signin-overlay" role="presentation" onClick={onClose}>
      <section
        className="signin-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="signin-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-signin" onClick={onClose} aria-label="Close sign in">
          ×
        </button>
        <p className="eyebrow">WELCOME BACK</p>
        <h2 id="signin-title">{authMode === 'signup' ? 'Create your account' : 'Sign in to RetroFit'}</h2>
        <p>Access your saved styles and keep fashion in circulation.</p>
        <form onSubmit={onSubmit}>
          {authMode === 'signup' && (
            <>
              <label htmlFor="signup-name">Full name</label>
              <input id="signup-name" name="name" type="text" required />
            </>
          )}
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" placeholder="you@example.com" required />
          <label htmlFor="password">Password</label>
          <input id="password" name="password" type="password" placeholder="Enter your password" required minLength={6} />
          {authMode === 'signup' && (
            <label className="seller-request-toggle">
              <input type="checkbox" name="sellerRequest" /> I’d like to sell on RetroFit (admin approval required)
            </label>
          )}
          <button className="primary-button" type="submit" disabled={authLoading}>
            {authLoading ? 'Please wait…' : authMode === 'signup' ? 'Create account' : 'Sign in'} <span>→</span>
          </button>
          {authError && (
            <p role="alert" className="auth-error">
              {authError}
            </p>
          )}
        </form>
        <button
          className="create-account"
          type="button"
          onClick={() => {
            setAuthMode(authMode === 'signup' ? 'signin' : 'signup');
            setAuthError('');
          }}
        >
          {authMode === 'signup' ? 'Already have an account? Sign in' : 'New here? Create an account'}
        </button>
      </section>
    </div>
  );
}
