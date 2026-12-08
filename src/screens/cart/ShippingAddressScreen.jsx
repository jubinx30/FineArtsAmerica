import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

export function ShippingAddressScreen() {
  const { checkoutDraft, setCheckoutDraft, push } = useMarketplace();
  const [form, setForm] = useState(checkoutDraft.shippingAddress);

  const update = (field) => (val) => setForm((prev) => ({ ...prev, [field]: val }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setCheckoutDraft((prev) => ({ ...prev, shippingAddress: form }));
    push('Payment');
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Shipping Address"
        subtitle={checkoutDraft.isGuest ? 'Guest Checkout · Step 1 of 2' : 'Step 1 of 2'}
      />

      <form
        className="screen-scroll"
        onSubmit={handleSubmit}
        style={{ padding: '16px 18px 28px', gap: '12px' }}
      >
        <FormField label="Full Name" value={form.fullName} onChange={update('fullName')} required />
        <FormField label="Receipt Email" type="email" value={form.email} onChange={update('email')} required />
        <FormField label="Street Address" value={form.street} onChange={update('street')} required />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 90px', gap: '10px' }}>
          <FormField label="City" value={form.city} onChange={update('city')} required />
          <FormField label="State" value={form.state} onChange={update('state')} required />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '10px' }}>
          <FormField label="ZIP Code" value={form.zip} onChange={update('zip')} required />
          <FormField label="Country" value={form.country} onChange={update('country')} required />
        </div>

        <button type="submit" className="btn-primary" style={{ marginTop: '8px' }}>
          Continue to Payment
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
