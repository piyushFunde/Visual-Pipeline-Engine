import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Check, Eye, EyeOff, FileText, Search } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import * as authApi from '../services/authApi';
import './AuthPage.css';

function ReplayflowMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className="auth-logo-mark" fill="none" style={{ color: '#a3d5b7' }}>
      <circle cx="6.5" cy="23.5" r="3" fill="currentColor" stroke="none" />
      <path d="M7.5 23.5 C13.5 23.5 11.5 13 17.5 13" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M17.5 7.2 C17.5 6.3 18.5 5.8 19.3 6.3 L27.3 11.9 C28 12.4 28 13.4 27.3 13.9 L19.3 19.5 C18.5 20 17.5 19.5 17.5 18.6 Z" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className="auth-provider-icon auth-provider-icon--google">
      <path fill="#4285F4" d="M19.6 10.23c0-.7-.06-1.37-.18-2.02H10v3.83h5.38a4.6 4.6 0 0 1-2 3.02v2.51h3.24c1.9-1.75 2.98-4.33 2.98-7.34Z" />
      <path fill="#34A853" d="M10 20c2.7 0 4.96-.9 6.62-2.43l-3.24-2.51c-.9.6-2.05.95-3.38.95-2.6 0-4.8-1.76-5.59-4.13H1.06v2.59A10 10 0 0 0 10 20Z" />
      <path fill="#FBBC05" d="M4.41 11.88A6 6 0 0 1 4.1 10c0-.65.11-1.29.31-1.88V5.53H1.06A10 10 0 0 0 0 10c0 1.61.39 3.14 1.06 4.47l3.35-2.59Z" />
      <path fill="#EA4335" d="M10 3.98c1.47 0 2.78.5 3.82 1.49l2.87-2.87C14.96.99 12.7 0 10 0A10 10 0 0 0 1.06 5.53l3.35 2.59C5.2 5.74 7.4 3.98 10 3.98Z" />
    </svg>
  );
}

function LeftPanel() {
  return (
    <div className="auth-left" aria-hidden="true">
      <Link to="/" className="auth-left-logo" tabIndex={-1}>
        <span className="auth-logo-box"><ReplayflowMark /></span>
        <span>REPLAYFLOW</span>
      </Link>

      <div className="auth-dot-field" />

      <div className="auth-preview-card">
        <div className="auth-preview-icon-row">
          <span className="auth-preview-icon"><FileText size={14} strokeWidth={1.8} /></span>
          <span className="auth-preview-dash" />
        </div>
        <div className="auth-preview-actions">
          <span className="auth-preview-primary">Ask the deal</span>
          <span className="auth-preview-secondary">Upload files</span>
        </div>
        <div className="auth-preview-query">
          What was gross margin in FY2025, and how did it change? <span>(sample)</span>
        </div>
        <div className="auth-preview-tags">
          <span>CIM.pdf · p.14</span>
          <span>Deck · slide 9</span>
          <span className="is-verified">Verified</span>
        </div>
      </div>

      <div className="auth-search-float">
        <span className="auth-preview-dash" />
        <span className="auth-search-icon"><Search size={15} strokeWidth={1.7} /></span>
      </div>

      <p className="auth-left-headline">
        Every answer,<br />traced to its page.
      </p>
    </div>
  );
}

function Spinner() {
  return <span className="auth-spinner" aria-hidden="true" />;
}

export default function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login: ctxLogin } = useAuth();
  const isSignup = location.pathname === '/signup';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [marketing, setMarketing] = useState(true);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [googleEnabled, setGoogleEnabled] = useState(false);
  const [providerError, setProviderError] = useState(false);
  const [staggerRevealed, setStaggerRevealed] = useState(false);
  const formRef = useRef(null);

  const handleName = (event) => {
    setName(event.target.value);
    setErrors((previous) => ({ ...previous, name: null }));
  };

  const handleEmail = (event) => {
    setEmail(event.target.value);
    setErrors((previous) => ({ ...previous, email: null }));
  };

  const handlePassword = (event) => {
    setPassword(event.target.value);
    setErrors((previous) => ({ ...previous, password: null }));
  };

  function validate() {
    const nextErrors = {};
    if (isSignup && !name.trim()) {
      nextErrors.name = 'Enter your name.';
    }
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (isSignup && password.length < 8) {
      nextErrors.password = 'Password must be at least 8 characters.';
    } else if (!isSignup && !password) {
      nextErrors.password = 'Password is required.';
    }
    return nextErrors;
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }

    setLoading(true);
    setErrors({});

    try {
      const userData = isSignup
        ? await authApi.register({
          name: name.trim(),
          email,
          password,
          marketingOptIn: marketing,
        })
        : await authApi.login({ email, password });
      ctxLogin(userData);
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 400);
    } catch (error) {
      setErrors({ server: error.message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const items = formRef.current?.querySelectorAll('.auth-stagger') || [];
    items.forEach((item, index) => {
      item.style.transitionDelay = `${index * 45}ms`;
    });
    setStaggerRevealed(true);
  }, [isSignup]);

  useEffect(() => {
    let active = true;
    authApi.getProviders()
      .then((providers) => {
        if (active) setGoogleEnabled(providers.google === true);
      })
      .catch(() => {
        if (active) setProviderError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (new URLSearchParams(location.search || '').has('oauthError')) {
      setErrors((previous) => ({
        ...previous,
        server: 'Google sign-in could not be completed. Try again or use your email and password.',
      }));
    }
  }, [location.search]);

  return (
    <div className="auth-page">
      <div className="auth-card">
        <LeftPanel />

        <div className="auth-right">
          <div className={`auth-form-wrap${staggerRevealed ? ' auth-form-wrap--revealed' : ''}`} ref={formRef}>
            <div className="auth-stagger">
              <h1 className="auth-heading">{isSignup ? 'Create an account' : 'Welcome back'}</h1>
              <p className="auth-subheading">
                {isSignup
                  ? 'You are a few moments away from getting started.'
                  : 'Log in to pick up where you left off.'}
              </p>
            </div>

            {errors.server && <div className="auth-banner auth-banner--error auth-stagger" role="alert">{errors.server}</div>}
            {success && <div className="auth-success-check" aria-label="Success"><Check size={26} strokeWidth={2.5} /></div>}

            <form onSubmit={handleSubmit} noValidate className="auth-form">
              {isSignup && (
                <label className="auth-checkbox-label auth-stagger">
                  <input
                    type="checkbox"
                    checked={marketing}
                    onChange={(event) => setMarketing(event.target.checked)}
                    className="auth-checkbox"
                  />
                  Send me tips, updates and offers
                </label>
              )}

              {isSignup && (
                <div className={`auth-field auth-stagger${errors.name ? ' auth-field--error' : ''}`}>
                  <label className="auth-label" htmlFor="auth-name">Name</label>
                  <input
                    id="auth-name"
                    type="text"
                    autoComplete="name"
                    className="auth-input"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={handleName}
                    aria-describedby={errors.name ? 'auth-name-err' : undefined}
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span id="auth-name-err" className="auth-field-error" role="alert">{errors.name}</span>}
                </div>
              )}

              <div className={`auth-field auth-stagger${errors.email ? ' auth-field--error' : ''}`}>
                <label className="auth-label" htmlFor="auth-email">Email</label>
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  className="auth-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={handleEmail}
                  aria-describedby={errors.email ? 'auth-email-err' : undefined}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span id="auth-email-err" className="auth-field-error" role="alert">{errors.email}</span>}
              </div>

              <div className={`auth-field auth-stagger${errors.password ? ' auth-field--error' : ''}`}>
                <label className="auth-label" htmlFor="auth-password">Password</label>
                <div className="auth-pw-wrap">
                  <input
                    id="auth-password"
                    type={showPw ? 'text' : 'password'}
                    autoComplete={isSignup ? 'new-password' : 'current-password'}
                    className="auth-input"
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={handlePassword}
                    aria-describedby={errors.password ? 'auth-pw-err' : undefined}
                    aria-invalid={!!errors.password}
                  />
                  <button
                    type="button"
                    className="auth-eye-btn"
                    onClick={() => setShowPw((value) => !value)}
                    aria-label={showPw ? 'Hide password' : 'Show password'}
                  >
                    {showPw ? <EyeOff size={16} strokeWidth={1.5} aria-hidden="true" /> : <Eye size={16} strokeWidth={1.5} aria-hidden="true" />}
                  </button>
                </div>
                {errors.password && <span id="auth-pw-err" className="auth-field-error" role="alert">{errors.password}</span>}
                {!isSignup && <a href="#forgot" className="auth-forgot">Forgot password?</a>}
              </div>

              {isSignup && (
                <p className="auth-terms auth-stagger">
                  By signing up, you accept the <Link to="/privacy">privacy policy</Link> and <Link to="/terms">terms of service</Link>.
                </p>
              )}

              <div className="auth-stagger">
                <button type="submit" className="auth-btn-primary" disabled={loading || success}>
                  {loading ? <><Spinner /> {isSignup ? 'Creating...' : 'Logging in...'}</>
                    : success ? <><Check size={18} aria-hidden="true" /> Done!</>
                      : isSignup ? 'Sign up' : 'Log in'}
                </button>
              </div>

              {providerError && (
                <p className="auth-provider-error auth-stagger" role="status">
                  Google sign-in is temporarily unavailable. You can still use your email and password.
                </p>
              )}
              {googleEnabled && (
                <>
                  <div className="auth-divider auth-stagger" aria-hidden="true"><span />or<span /></div>
                  <div className="auth-oauth auth-stagger">
                    <a className="auth-btn-oauth" href={authApi.googleLoginUrl()}>
                      <GoogleMark />Continue with Google
                    </a>
                  </div>
                </>
              )}

              <p className="auth-footer-link auth-stagger">
                {isSignup ? <>Already have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/signup">Create an account</Link></>}
              </p>
            </form>
          </div>
        </div>
      </div>

    </div>
  );
}

