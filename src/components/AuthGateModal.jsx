import { useState } from 'react';
import { Lock, X } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';
import { FormField } from './FormField';

export function AuthGateModal() {
  const { authModal, closeAuthModal, signIn } = useMarketplace();
  const [name, setName] = useState('Clara Kensington');
  const [email, setEmail] = useState('clara@gallery.org');

  if (!authModal.open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn({
      name: name.trim() || 'Clara Kensington',
      email: email.trim() || 'clara@gallery.org',
    });
  };

  return (
    <div className="modal-backdrop" onClick={closeAuthModal}>
      <div className="modal-sheet" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '50%',
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Lock size={15} />
            </div>
            <h3 className="serif-title" style={{ fontSize: '22px' }}>
              Sign In Required
            </h3>
          </div>
          <button className="icon-btn" onClick={closeAuthModal} aria-label="Close sign in dialog">
            <X size={16} />
          </button>
        </div>

        <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', margin: '0 0 16px', lineHeight: 1.5 }}>
          {authModal.reason || 'Sign in to continue with your Fine Art America collector account.'}
        </p>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <FormField label="Full Name" value={name} onChange={setName} placeholder="Your name" required />
          <FormField label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" required />
          <button type="submit" className="btn-primary" style={{ marginTop: '4px' }}>
            Sign In & Continue
          </button>
          <button type="button" className="btn-secondary" onClick={closeAuthModal}>
            Continue as Guest
          </button>
        </form>
      </div>
    </div>
  );
}
