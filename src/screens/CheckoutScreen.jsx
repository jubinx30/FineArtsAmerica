import { useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  ChevronRight,
  Plus,
  CheckCircle2,
  Check,
} from 'lucide-react';
import { PAYMENT_METHODS } from '../data/catalog';

const STEPS = [
  { id: 1, label: 'Shipping' },
  { id: 2, label: 'Payment' },
  { id: 3, label: 'Review' },
];

export function CheckoutScreen({
  total,
  itemCount,
  addresses,
  selectedAddressId,
  onSelectAddress,
  onAddAddress,
  onBack,
  onOrderSuccess,
}) {
  const [step, setStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newStreet, setNewStreet] = useState('');
  const [newCityZip, setNewCityZip] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const selectedAddress = addresses.find((a) => a.id === selectedAddressId) || addresses[0];

  const handleSaveAddress = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newStreet.trim() || !newCityZip.trim()) return;
    onAddAddress({
      id: `addr-${Date.now()}`,
      name: newName.trim(),
      street: newStreet.trim(),
      cityStateZip: newCityZip.trim(),
    });
    setNewName('');
    setNewStreet('');
    setNewCityZip('');
    setShowAddForm(false);
  };

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    onOrderSuccess();
  };

  if (orderPlaced) {
    return (
      <div
        className="screen-enter"
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '28px',
          gap: '14px',
        }}
      >
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '999px',
            background: 'var(--accent-espresso)',
            color: '#faf6f0',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 14px 30px rgba(43, 35, 29, 0.22)',
          }}
        >
          <CheckCircle2 size={34} />
        </div>
        <h1 className="serif" style={{ margin: 0, fontSize: '32px', fontWeight: 600 }}>
          Order Confirmed
        </h1>
        <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.5, color: 'var(--ink-secondary)', maxWidth: '270px' }}>
          Thank you, {selectedAddress?.name}. Your museum-quality prints are being prepared and will ship free to{' '}
          <strong>{selectedAddress?.street}</strong>.
        </p>
        <div
          style={{
            marginTop: '6px',
            padding: '10px 18px',
            borderRadius: '14px',
            background: 'rgba(255, 250, 243, 0.78)',
            border: '1px solid rgba(51, 41, 34, 0.08)',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          Total Paid: ${total.toFixed(2)}
        </div>
        <button
          type="button"
          className="primary-cta"
          style={{ marginTop: '12px', maxWidth: '240px' }}
          onClick={onBack}
        >
          Continue Exploring
        </button>
      </div>
    );
  }

  return (
    <div
      className="screen-enter"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        padding: '4px 18px 24px',
        overflow: 'hidden',
      }}
    >
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 0 14px',
          flexShrink: 0,
        }}
      >
        <button type="button" className="icon-circle-btn" aria-label="Go back" onClick={onBack}>
          <ArrowLeft size={18} />
        </button>
        <h1 className="serif" style={{ margin: 0, fontSize: '23px', fontWeight: 600 }}>
          Checkout
        </h1>
        <div style={{ width: '38px' }} />
      </header>

      {/* 3-Step Indicator */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '4px 10px 18px',
          flexShrink: 0,
        }}
      >
        {STEPS.map((s, idx) => {
          const active = step === s.id;
          const completed = step > s.id;
          return (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', flex: idx < 2 ? 1 : 'none' }}>
              <button
                type="button"
                onClick={() => setStep(s.id)}
                style={{
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '5px',
                  cursor: 'pointer',
                }}
              >
                <span
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '999px',
                    background: active || completed ? 'var(--accent-espresso)' : 'rgba(51, 41, 34, 0.14)',
                    color: active || completed ? '#faf6f0' : 'var(--ink-secondary)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {completed ? <Check size={12} /> : s.id}
                </span>
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: active ? 700 : 500,
                    color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                  }}
                >
                  {s.label}
                </span>
              </button>

              {idx < 2 && (
                <div
                  style={{
                    flex: 1,
                    height: '1.5px',
                    background: step > s.id ? 'var(--accent-espresso)' : 'rgba(51, 41, 34, 0.14)',
                    margin: '0 8px 18px',
                  }}
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Scrollable Checkout Body */}
      <div className="screen-scroll" style={{ flex: 1 }}>
        {/* Shipping Address Section */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '10px',
          }}
        >
          <h2 style={{ margin: 0, fontSize: '14.5px', fontWeight: 700 }}>Shipping Address</h2>
          <button
            type="button"
            onClick={() => setShowAddForm((v) => !v)}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--ink-secondary)',
              fontSize: '12px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <span>Add New Address</span>
            <Plus size={13} />
          </button>
        </div>

        {showAddForm && (
          <form
            onSubmit={handleSaveAddress}
            style={{
              marginBottom: '12px',
              padding: '12px',
              borderRadius: '16px',
              background: 'rgba(255, 250, 243, 0.9)',
              border: '1px solid rgba(51, 41, 34, 0.1)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <input
              type="text"
              placeholder="Full Name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{
                height: '36px',
                borderRadius: '10px',
                border: '1px solid rgba(51, 41, 34, 0.14)',
                padding: '0 10px',
                fontSize: '12.5px',
                background: '#fff',
              }}
            />
            <input
              type="text"
              placeholder="Street Address"
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
              style={{
                height: '36px',
                borderRadius: '10px',
                border: '1px solid rgba(51, 41, 34, 0.14)',
                padding: '0 10px',
                fontSize: '12.5px',
                background: '#fff',
              }}
            />
            <input
              type="text"
              placeholder="City, Postal Code"
              value={newCityZip}
              onChange={(e) => setNewCityZip(e.target.value)}
              style={{
                height: '36px',
                borderRadius: '10px',
                border: '1px solid rgba(51, 41, 34, 0.14)',
                padding: '0 10px',
                fontSize: '12.5px',
                background: '#fff',
              }}
            />
            <button
              type="submit"
              style={{
                height: '36px',
                borderRadius: '999px',
                border: 'none',
                background: 'var(--accent-espresso)',
                color: '#faf6f0',
                fontSize: '12.5px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Save Address
            </button>
          </form>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '20px' }}>
          {addresses.map((addr) => {
            const active = addr.id === selectedAddress?.id;
            return (
              <button
                key={addr.id}
                type="button"
                onClick={() => {
                  onSelectAddress(addr.id);
                  setStep(2);
                }}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '13px 14px',
                  borderRadius: '18px',
                  background: active ? 'rgba(255, 250, 243, 0.88)' : 'rgba(255, 250, 243, 0.55)',
                  border: active ? '1.5px solid var(--accent-espresso)' : '1px solid rgba(255, 255, 255, 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <MapPin size={18} color="var(--ink-secondary)" />
                  <div>
                    <div style={{ fontSize: '13.5px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {addr.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                      {addr.street}, {addr.cityStateZip}
                    </div>
                  </div>
                </div>
                <span
                  style={{
                    width: '16px',
                    height: '16px',
                    borderRadius: '999px',
                    border: active ? '5px solid var(--accent-espresso)' : '1.5px solid var(--ink-muted)',
                    flexShrink: 0,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Payment Method Section */}
        <h2 style={{ margin: '0 0 10px', fontSize: '14.5px', fontWeight: 700 }}>Payment Method</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {PAYMENT_METHODS.map((pm) => {
            const active = paymentMethod === pm.id;
            return (
              <button
                key={pm.id}
                type="button"
                onClick={() => {
                  setPaymentMethod(pm.id);
                  setStep(3);
                }}
                style={{
                  width: '100%',
                  padding: '13px 14px',
                  borderRadius: '16px',
                  background: active ? 'rgba(255, 250, 243, 0.9)' : 'rgba(255, 250, 243, 0.58)',
                  border: active ? '1.5px solid var(--accent-espresso)' : '1px solid rgba(255, 255, 255, 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <CreditCard size={17} color="var(--ink-secondary)" />
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--ink-primary)' }}>
                      {pm.label}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>{pm.subtitle}</div>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--ink-muted)" />
              </button>
            );
          })}
        </div>

        {step === 3 && (
          <div
            style={{
              marginTop: '14px',
              padding: '12px 14px',
              borderRadius: '16px',
              background: 'rgba(255, 250, 243, 0.72)',
              border: '1px solid rgba(51, 41, 34, 0.08)',
              fontSize: '12px',
              color: 'var(--ink-secondary)',
            }}
          >
            Ready to place order for <strong>{itemCount}</strong> artwork{itemCount === 1 ? '' : 's'} to{' '}
            <strong>{selectedAddress?.street}</strong>.
          </div>
        )}
      </div>

      {/* Total & Place Order */}
      <div
        style={{
          paddingTop: '14px',
          borderTop: '1px solid rgba(51, 41, 34, 0.1)',
          marginTop: '10px',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <span style={{ fontSize: '15px', fontWeight: 700 }}>Total</span>
          <span style={{ fontSize: '20px', fontWeight: 700 }}>${total.toFixed(2)}</span>
        </div>

        <button type="button" className="primary-cta" onClick={handlePlaceOrder}>
          Place Order
        </button>
      </div>
    </div>
  );
}
