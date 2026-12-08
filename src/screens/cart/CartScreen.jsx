import { useState } from 'react';
import { Minus, Plus, ShoppingBag, SlidersHorizontal, Tag, Trash2 } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function CartScreen() {
  const {
    cart,
    cartTotals,
    promoCode,
    setPromoCode,
    updateCartQty,
    removeCartItem,
    isSignedIn,
    setCheckoutDraft,
    push,
    switchTab,
  } = useMarketplace();

  const [promoInput, setPromoInput] = useState(promoCode);
  const [promoMsg, setPromoMsg] = useState('');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    setPromoCode(code);
    if (code === 'GALLERY10') {
      setPromoMsg('GALLERY10 applied (10% off)');
    } else if (code) {
      setPromoMsg('Try code GALLERY10 for 10% off');
    } else {
      setPromoMsg('');
    }
  };

  const handleCheckout = () => {
    if (isSignedIn) {
      setCheckoutDraft((prev) => ({ ...prev, isGuest: false }));
      push('ShippingAddress');
    } else {
      push('CheckoutAuth');
    }
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Shopping Cart"
        subtitle={`${cartTotals.itemCount} ${cartTotals.itemCount === 1 ? 'item' : 'items'}`}
        showBack={false}
      />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '14px' }}>
        {cart.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '52px 16px' }}>
            <div
              style={{
                width: '56px',
                height: '56px',
                borderRadius: '50%',
                background: 'var(--bg-elevated)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '12px',
              }}
            >
              <ShoppingBag size={24} color="var(--text-muted)" />
            </div>
            <h3 className="serif-title" style={{ fontSize: '24px' }}>
              Your gallery bag is empty
            </h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-muted)', marginTop: '6px' }}>
              Explore museum-grade prints, framed pieces, and home objects.
            </p>
            <button className="btn-primary" style={{ marginTop: '16px' }} onClick={() => switchTab('home')}>
              Browse Curated Works
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: '14px',
                  background: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  boxShadow: 'var(--shadow-card)',
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  style={{ width: '74px', height: '74px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                    <div className="serif-title" style={{ fontSize: '18px' }}>
                      {item.title}
                    </div>
                    <button
                      onClick={() => removeCartItem(item.id)}
                      aria-label="Remove item"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {item.productName} · {item.sizeLabel}
                  </div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-secondary)', marginTop: '2px' }}>
                    {item.frameLabel}
                    {item.matLabel && item.matLabel !== 'None' ? ` · ${item.matLabel}` : ''}
                  </div>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      marginTop: '10px',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <button
                        className="icon-btn"
                        style={{ width: '28px', height: '28px' }}
                        onClick={() => updateCartQty(item.id, -1)}
                        aria-label="Decrease quantity"
                      >
                        <Minus size={13} />
                      </button>
                      <span style={{ fontSize: '13px', fontWeight: 600 }}>{item.quantity}</span>
                      <button
                        className="icon-btn"
                        style={{ width: '28px', height: '28px' }}
                        onClick={() => updateCartQty(item.id, 1)}
                        aria-label="Increase quantity"
                      >
                        <Plus size={13} />
                      </button>
                      <button
                        onClick={() => push('CustomizeProduct', { editingCartItemId: item.id })}
                        style={{
                          fontSize: '11.5px',
                          color: 'var(--accent)',
                          fontWeight: 600,
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          marginLeft: '4px',
                        }}
                      >
                        <SlidersHorizontal size={12} /> Edit
                      </button>
                    </div>
                    <div style={{ fontSize: '14.5px', fontWeight: 700 }}>
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} style={{ display: 'flex', gap: '8px' }}>
              <div style={{ position: 'relative', flex: 1 }}>
                <Tag
                  size={14}
                  color="var(--text-muted)"
                  style={{ position: 'absolute', left: '11px', top: '50%', transform: 'translateY(-50%)' }}
                />
                <input
                  className="form-input"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (GALLERY10)"
                  style={{ paddingLeft: '32px' }}
                />
              </div>
              <button type="submit" className="btn-secondary" style={{ width: 'auto', padding: '0 16px' }}>
                Apply
              </button>
            </form>
            {promoMsg && (
              <div style={{ fontSize: '12px', color: cartTotals.promoApplied ? 'var(--success)' : 'var(--text-muted)' }}>
                {promoMsg}
              </div>
            )}

            {/* Totals */}
            <div
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                fontSize: '13.5px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Subtotal</span>
                <span>{formatCurrency(cartTotals.subtotal)}</span>
              </div>
              {cartTotals.discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                  <span>Promo Discount (10%)</span>
                  <span>-{formatCurrency(cartTotals.discount)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Shipping</span>
                <span>{cartTotals.shipping === 0 ? 'Complimentary' : formatCurrency(cartTotals.shipping)}</span>
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  paddingTop: '8px',
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '16px',
                  fontWeight: 700,
                }}
              >
                <span>Estimated Total</span>
                <span>{formatCurrency(cartTotals.total)}</span>
              </div>
            </div>

            <button className="btn-primary" onClick={handleCheckout}>
              Proceed to Checkout · {formatCurrency(cartTotals.total)}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
