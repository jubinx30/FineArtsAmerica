import { useState } from 'react';
import { Lock, Palette, Sparkles } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

export function AccountAuthScreen() {
  const { signIn, push } = useMarketplace();
  const [mode, setMode] = useState('signin');
  const [name, setName] = useState('Clara Kensington');
  const [email, setEmail] = useState('clara@gallery.org');

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn({
      name: name.trim() || 'Clara Kensington',
      email: email.trim() || 'clara@gallery.org',
      role: 'collector',
    });
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Account" subtitle="Sign in to access Favorites, Orders & Studio" showBack={false} />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '18px' }}>
        <div
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--accent-soft)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            gap: '10px',
            alignItems: 'flex-start',
          }}
        >
          <Lock size={17} color="var(--accent)" style={{ marginTop: '2px', flexShrink: 0 }} />
          <div style={{ fontSize: '12.5px', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
            Guests can browse, search, and check out anytime. Sign in to save favorites, view order history, or sell art.
          </div>
        </div>

        <div className="pill-row">
          <button className={`pill ${mode === 'signin' ? 'active' : ''}`} onClick={() => setMode('signin')}>
            Sign In
          </button>
          <button className={`pill ${mode === 'signup' ? 'active' : ''}`} onClick={() => setMode('signup')}>
            Create Account
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {mode === 'signup' && (
            <FormField label="Full Name" value={name} onChange={setName} placeholder="Clara Kensington" required />
          )}
          <FormField label="Email Address" type="email" value={email} onChange={setEmail} required />
          <button type="submit" className="btn-primary">
            {mode === 'signin' ? 'Sign In to Collector Account' : 'Create Collector Account'}
          </button>
        </form>

        <div
          style={{
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginTop: '6px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Palette size={18} color="var(--accent)" />
            <h3 className="serif-title" style={{ fontSize: '21px' }}>
              Sell Your Art
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Independent artists & photographers keep full control over retail markups, prints, and payouts.
          </p>
          <button className="btn-secondary" onClick={() => push('SellArtIntro')}>
            <Sparkles size={15} color="var(--accent)" />
            Explore Selling on FAA
          </button>
        </div>
      </div>
    </div>
  );
}
