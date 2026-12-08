import { useState } from 'react';
import { UserCheck, UserPlus } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

export function CheckoutAuthScreen() {
  const { signIn, setCheckoutDraft, push } = useMarketplace();
  const [name, setName] = useState('Clara Kensington');
  const [email, setEmail] = useState('clara@gallery.org');

  const handleSignInAndContinue = (e) => {
    e.preventDefault();
    signIn({
      name: name.trim() || 'Clara Kensington',
      email: email.trim() || 'clara@gallery.org',
    });
    setCheckoutDraft((prev) => ({ ...prev, isGuest: false }));
    push('ShippingAddress');
  };

  const handleGuestCheckout = () => {
    setCheckoutDraft((prev) => ({ ...prev, isGuest: true }));
    push('ShippingAddress');
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Checkout" subtitle="Sign in or continue as guest" />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '18px' }}>
        <div
          style={{
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserCheck size={18} color="var(--accent)" />
            <h3 className="serif-title" style={{ fontSize: '21px' }}>
              Sign in for order tracking
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            Save this order to your collector history and earn exhibition rewards.
          </p>
          <form onSubmit={handleSignInAndContinue} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FormField label="Full Name" value={name} onChange={setName} required />
            <FormField label="Email" type="email" value={email} onChange={setEmail} required />
            <button type="submit" className="btn-primary">
              Sign In & Continue
            </button>
          </form>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-muted)', fontSize: '12px' }}>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-subtle)' }} />
          <span>OR</span>
          <div style={{ flex: 1, height: '1px', background: 'var(--border-subtle)' }} />
        </div>

        <div
          style={{
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1px solid var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserPlus size={18} color="var(--text-primary)" />
            <h3 className="serif-title" style={{ fontSize: '20px' }}>
              Guest Checkout
            </h3>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
            No account needed. You&apos;ll still receive an instant confirmation and order status link.
          </p>
          <button className="btn-secondary" onClick={handleGuestCheckout}>
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
}
