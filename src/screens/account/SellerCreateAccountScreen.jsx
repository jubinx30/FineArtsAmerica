import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

export function SellerCreateAccountScreen() {
  const { signIn, push } = useMarketplace();
  const [name, setName] = useState('Aria Montgomery');
  const [email, setEmail] = useState('aria@studio.art');
  const [password, setPassword] = useState('••••••••••');

  const handleSubmit = (e) => {
    e.preventDefault();
    signIn({
      name: name.trim() || 'Aria Montgomery',
      email: email.trim() || 'aria@studio.art',
      role: 'artist',
    });
    push('SellerProfileSetup');
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Create Artist Account" subtitle="Independent Artist · Step 2" />

      <form className="screen-scroll" onSubmit={handleSubmit} style={{ padding: '18px 18px 28px', gap: '14px' }}>
        <FormField label="Artist / Studio Name" value={name} onChange={setName} required />
        <FormField label="Email Address" type="email" value={email} onChange={setEmail} required />
        <FormField label="Password" type="password" value={password} onChange={setPassword} required />

        <button type="submit" className="btn-primary" style={{ marginTop: '6px' }}>
          Continue to Profile Setup
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
