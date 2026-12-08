import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

export function SellerProfileSetupScreen() {
  const { user, updateProfile, startNewSellerDraft, push } = useMarketplace();
  const [name, setName] = useState(user?.name || 'Aria Montgomery');
  const [location, setLocation] = useState(user?.location || 'Portland, OR');
  const [bio, setBio] = useState(
    user?.bio || 'Contemporary painter & fine art photographer creating warm atmospheric studies.'
  );
  const [payoutMethod, setPayoutMethod] = useState(user?.payoutMethod || 'Bank Transfer ••4812');

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile({ name, location, bio, payoutMethod, role: 'artist' });
    startNewSellerDraft();
    push('UploadArtwork');
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Profile Setup" subtitle="Bio, Studio & Payouts" />

      <form className="screen-scroll" onSubmit={handleSubmit} style={{ padding: '18px 18px 28px', gap: '14px' }}>
        <FormField label="Display Name" value={name} onChange={setName} required />
        <FormField label="Studio Location" value={location} onChange={setLocation} required />
        <FormField label="Artist Bio" value={bio} onChange={setBio} multiline rows={3} required />
        <FormField label="Payout Account" value={payoutMethod} onChange={setPayoutMethod} required />

        <button type="submit" className="btn-primary" style={{ marginTop: '6px' }}>
          Save & Upload First Artwork
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
