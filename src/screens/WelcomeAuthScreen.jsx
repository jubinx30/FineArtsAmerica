import { useState } from 'react';
import { ArrowRight, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';

export function WelcomeAuthScreen() {
  const { signIn, setWelcomeAuthDone } = useMarketplace();
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('Clara Kensington');
  const [email, setEmail] = useState('clara.kensington@gallery.org');
  const [password, setPassword] = useState('GalleryPass2025!');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn({
      name: name.trim() || 'Clara Kensington',
      email: email.trim() || 'clara.kensington@gallery.org',
      role: 'collector',
    });
    setWelcomeAuthDone(true);
  };

  return (
    <div
      className="screen-scroll screen-enter"
      style={{
        padding: '62px 22px 34px',
        justifyContent: 'space-between',
        gap: '18px',
      }}
    >
      <div>
        <div
          style={{
            fontSize: '10.5px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            fontWeight: 700,
          }}
        >
          Fine Art America
        </div>
        <h1 className="serif-title" style={{ fontSize: '36px', marginTop: '6px' }}>
          {mode === 'login' ? 'Welcome Back' : 'Join the Gallery'}
        </h1>
        <p style={{ margin: '8px 0 0', fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {mode === 'login'
            ? 'Sign in with your pre-filled collector account to explore curated works, AR previews, and studio editions.'
            : 'Create your collector profile in seconds with pre-filled demo details.'}
        </p>
      </div>

      {/* Frosted Glass Auth Card */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: '18px 16px',
          borderRadius: '22px',
          background: 'var(--bg-card)',
          backdropFilter: 'blur(20px) saturate(145%)',
          WebkitBackdropFilter: 'blur(20px) saturate(145%)',
          border: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-card)',
          display: 'flex',
          flexDirection: 'column',
          gap: '13px',
          flexShrink: 0,
        }}
      >
        <div className="pill-row" style={{ gap: '8px' }}>
          <button
            type="button"
            className={`pill ${mode === 'login' ? 'active' : ''}`}
            style={{ flex: 1, textAlign: 'center' }}
            onClick={() => setMode('login')}
          >
            Log In
          </button>
          <button
            type="button"
            className={`pill ${mode === 'signup' ? 'active' : ''}`}
            style={{ flex: 1, textAlign: 'center' }}
            onClick={() => setMode('signup')}
          >
            Sign Up
          </button>
        </div>

        {mode === 'signup' && (
          <label className="form-field">
            <span className="form-label">Full Name</span>
            <div style={{ position: 'relative' }}>
              <User
                size={15}
                color="var(--text-muted)"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
              />
              <input
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Clara Kensington"
                style={{ paddingLeft: '36px' }}
                required
              />
            </div>
          </label>
        )}

        <label className="form-field">
          <span className="form-label">Email Address</span>
          <div style={{ position: 'relative' }}>
            <Mail
              size={15}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="form-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="clara.kensington@gallery.org"
              style={{ paddingLeft: '36px' }}
              required
            />
          </div>
        </label>

        <label className="form-field">
          <span className="form-label">Password</span>
          <div style={{ position: 'relative' }}>
            <Lock
              size={15}
              color="var(--text-muted)"
              style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              className="form-input"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{ paddingLeft: '36px', paddingRight: '38px' }}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              style={{
                position: 'absolute',
                right: '11px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            >
              {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </label>

        <button type="submit" className="btn-primary" style={{ marginTop: '4px' }}>
          {mode === 'login' ? 'Log In to Gallery' : 'Create Account'}
          <ArrowRight size={16} />
        </button>
      </form>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
        <button className="btn-secondary" onClick={() => setWelcomeAuthDone(true)}>
          Continue as Guest
        </button>
        <div style={{ textAlign: 'center', fontSize: '11.5px', color: 'var(--text-muted)' }}>
          Demo credentials are pre-filled for instant access
        </div>
      </div>
    </div>
  );
}
