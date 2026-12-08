import { ArrowLeft, Trash2, X, Heart, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';

export function BagScreen({
  bagItems,
  artworks,
  savedIds,
  onBack,
  onClearBag,
  onUpdateQty,
  onRemoveItem,
  onToggleSave,
  onOpenArtwork,
  onCheckout,
  onExplore,
}) {
  const enriched = bagItems
    .map((item) => {
      const artwork = artworks.find((a) => a.id === item.artworkId);
      return artwork ? { ...item, artwork } : null;
    })
    .filter(Boolean);

  const subtotal = enriched.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const shipping = 0;
  const total = subtotal + shipping;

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
      {/* Top Header */}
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
          Shopping Bag
        </h1>

        <button
          type="button"
          className="icon-circle-btn"
          aria-label="Clear shopping bag"
          onClick={onClearBag}
          disabled={enriched.length === 0}
          style={{ opacity: enriched.length === 0 ? 0.4 : 1 }}
        >
          <Trash2 size={17} strokeWidth={1.85} />
        </button>
      </header>

      {enriched.length === 0 ? (
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '24px',
            gap: '12px',
          }}
        >
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: '999px',
              background: 'rgba(255, 250, 243, 0.8)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--ink-secondary)',
            }}
          >
            <ShoppingBag size={26} />
          </div>
          <div className="serif" style={{ fontSize: '24px', fontWeight: 600 }}>
            Your Bag is Empty
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-muted)', maxWidth: '240px' }}>
            Explore museum-grade canvas prints, framed editions, and curated wall art.
          </p>
          <button
            type="button"
            className="primary-cta"
            style={{ marginTop: '8px', maxWidth: '220px' }}
            onClick={onExplore}
          >
            Explore Artworks
          </button>
        </div>
      ) : (
        <>
          <div className="screen-scroll" style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {enriched.map((item) => {
              const isSaved = savedIds.includes(item.artwork.id);
              return (
                <div
                  key={item.key}
                  style={{
                    display: 'flex',
                    gap: '12px',
                    padding: '12px',
                    borderRadius: '20px',
                    background: 'rgba(255, 250, 243, 0.72)',
                    border: '1px solid rgba(255, 255, 255, 0.75)',
                    boxShadow: '0 6px 16px rgba(43, 35, 29, 0.05)',
                  }}
                >
                  <div
                    onClick={() => onOpenArtwork(item.artwork.id)}
                    style={{
                      width: '84px',
                      height: '84px',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      flexShrink: 0,
                      cursor: 'pointer',
                      background: '#e5dac9',
                    }}
                  >
                    <ArtImage
                      src={item.artwork.image}
                      fallbackKey={item.artwork.fallbackKey}
                      alt={item.artwork.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                    />
                  </div>

                  <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '6px' }}>
                      <div style={{ minWidth: 0 }}>
                        <div
                          onClick={() => onOpenArtwork(item.artwork.id)}
                          style={{
                            fontSize: '14.5px',
                            fontWeight: 700,
                            color: 'var(--ink-primary)',
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            cursor: 'pointer',
                          }}
                        >
                          {item.artwork.title}
                        </div>
                        <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                          {item.medium} • {item.size}
                        </div>
                        <div style={{ fontSize: '14px', fontWeight: 700, marginTop: '5px' }}>
                          ${(item.unitPrice * item.quantity).toFixed(2)}
                        </div>
                      </div>

                      <button
                        type="button"
                        aria-label={`Remove ${item.artwork.title}`}
                        onClick={() => onRemoveItem(item.key)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: 'var(--ink-muted)',
                          cursor: 'pointer',
                          padding: '2px',
                        }}
                      >
                        <X size={15} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '8px' }}>
                      <div
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '10px',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(231, 221, 208, 0.75)',
                        }}
                      >
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => onUpdateQty(item.key, -1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--ink-primary)',
                            cursor: 'pointer',
                            padding: 0,
                            display: 'inline-flex',
                          }}
                        >
                          <Minus size={13} />
                        </button>
                        <span style={{ fontSize: '12.5px', fontWeight: 700, minWidth: '14px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => onUpdateQty(item.key, 1)}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--ink-primary)',
                            cursor: 'pointer',
                            padding: 0,
                            display: 'inline-flex',
                          }}
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        aria-label={isSaved ? 'Saved' : 'Save for later'}
                        onClick={() => onToggleSave(item.artwork.id)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: isSaved ? '#9c3d32' : 'var(--ink-secondary)',
                          cursor: 'pointer',
                          padding: '2px',
                        }}
                      >
                        <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary & Checkout */}
          <div
            style={{
              paddingTop: '14px',
              borderTop: '1px solid rgba(51, 41, 34, 0.1)',
              marginTop: '10px',
              flexShrink: 0,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '6px' }}>
              <span>Subtotal</span>
              <span style={{ fontWeight: 600 }}>${subtotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--ink-secondary)', marginBottom: '12px' }}>
              <span>Shipping</span>
              <span style={{ fontWeight: 600 }}>${shipping.toFixed(2)}</span>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '10px',
                borderTop: '1px solid rgba(51, 41, 34, 0.08)',
                marginBottom: '16px',
              }}
            >
              <span style={{ fontSize: '15px', fontWeight: 700 }}>Total</span>
              <span style={{ fontSize: '20px', fontWeight: 700 }}>${total.toFixed(2)}</span>
            </div>

            <button type="button" className="primary-cta" onClick={onCheckout}>
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
