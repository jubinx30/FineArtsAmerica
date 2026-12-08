import { useState } from 'react';
import { CreditCard, Lock } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card' },
  { id: 'apple', label: 'Apple Pay' },
  { id: 'paypal', label: 'PayPal' },
];

export function PaymentScreen() {
  const { cartTotals, placeOrder, replace } = useMarketplace();
  const [method, setMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [expiry, setExpiry] = useState('09/28');
  const [cvc, setCvc] = useState('842');

  const handlePay = (e) => {
    e.preventDefault();
    const order = placeOrder();
    replace('OrderConfirmation', { orderId: order.id, order });
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Payment" subtitle="Step 2 of 2 · Encrypted checkout" />

      <form className="screen-scroll" onSubmit={handlePay} style={{ padding: '16px 18px 28px', gap: '16px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>Payment Method</div>
          {PAYMENT_METHODS.map((pm) => {
            const active = method === pm.id;
            return (
              <button
                type="button"
                key={pm.id}
                onClick={() => setMethod(pm.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '13px 14px',
                  borderRadius: '12px',
                  background: active ? 'var(--accent-soft)' : 'var(--bg-secondary)',
                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-subtle)'}`,
                  fontWeight: active ? 600 : 500,
                  fontSize: '14px',
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CreditCard size={16} color={active ? 'var(--accent)' : 'var(--text-muted)'} />
                  {pm.label}
                </span>
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '50%',
                    border: `4px solid ${active ? 'var(--accent)' : 'var(--border-strong)'}`,
                  }}
                />
              </button>
            );
          })}
        </div>

        {method === 'card' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <FormField label="Card Number" value={cardNumber} onChange={setCardNumber} required />
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <FormField label="Expiry" value={expiry} onChange={setExpiry} required />
              <FormField label="Security Code" value={cvc} onChange={setCvc} required />
            </div>
          </div>
        )}

        <div
          style={{
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>Amount Due</span>
          <strong style={{ fontSize: '18px' }}>{formatCurrency(cartTotals.total)}</strong>
        </div>

        <button type="submit" className="btn-primary">
          <Lock size={15} />
          Place Order · {formatCurrency(cartTotals.total)}
        </button>
      </form>
    </div>
  );
}
