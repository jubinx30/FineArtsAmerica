import { useState } from 'react';
import { ArrowLeft, Heart, Share2, Star, Truck, ChevronDown, Check } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';
import { StatusBar } from '../components/StatusBar';
import { MEDIUMS, SIZES, computeVariantPrice } from '../data/catalog';

export function ArtworkDetailScreen({
  artwork,
  isSaved,
  onToggleSave,
  onBack,
  onOpenArtist,
  onAddToBag,
  onShare,
}) {
  const [selectedMedium, setSelectedMedium] = useState('Canvas');
  const [selectedSize, setSelectedSize] = useState('12 x 16 in');
  const [justAdded, setJustAdded] = useState(false);

  const livePrice = computeVariantPrice(artwork.price, selectedMedium, selectedSize);

  const handleAdd = () => {
    onAddToBag(artwork.id, selectedMedium, selectedSize, livePrice);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <div
      className="screen-enter"
      style={{
        position: 'relative',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        background: '#efe7da',
        overflow: 'hidden',
      }}
    >
      <StatusBar overlay light />

      {/* Top Hero Image */}
      <div style={{ position: 'relative', height: '46%', minHeight: '320px', flexShrink: 0 }}>
        <ArtImage
          src={artwork.image}
          fallbackKey={artwork.fallbackKey}
          alt={artwork.title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(20,16,12,0.28) 0%, rgba(20,16,12,0) 40%, rgba(20,16,12,0.12) 100%)',
          }}
        />

        {/* Floating Top Actions */}
        <div
          style={{
            position: 'absolute',
            top: '50px',
            left: '16px',
            right: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Go back"
            onClick={onBack}
          >
            <ArrowLeft size={18} strokeWidth={2} />
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            aria-label={isSaved ? 'Remove from saved' : 'Save artwork'}
            onClick={() => onToggleSave(artwork.id)}
            style={{ color: isSaved ? '#9c3d32' : 'var(--ink-primary)' }}
          >
            <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} strokeWidth={2} />
          </button>
        </div>
      </div>

      {/* Overlapping Cream Sheet */}
      <div
        className="screen-scroll"
        style={{
          position: 'relative',
          marginTop: '-28px',
          flex: 1,
          borderTopLeftRadius: '30px',
          borderTopRightRadius: '30px',
          background: 'linear-gradient(180deg, #faf5ec 0%, #ede3d3 100%)',
          boxShadow: '0 -12px 30px rgba(43, 35, 29, 0.14)',
          padding: '22px 22px 26px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div>
          {/* Title + Share */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px' }}>
            <div>
              <h1
                className="serif"
                style={{
                  margin: 0,
                  fontSize: '30px',
                  lineHeight: 1.05,
                  fontWeight: 600,
                  color: 'var(--ink-primary)',
                }}
              >
                {artwork.title}
              </h1>
              <button
                type="button"
                onClick={() => onOpenArtist(artwork.artistId)}
                style={{
                  marginTop: '4px',
                  border: 'none',
                  background: 'transparent',
                  padding: 0,
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 500,
                  color: 'var(--ink-secondary)',
                  cursor: 'pointer',
                  textDecoration: 'underline',
                  textDecorationColor: 'rgba(90, 78, 67, 0.3)',
                  textUnderlineOffset: '3px',
                }}
              >
                by {artwork.artistName}
              </button>
            </div>

            <button
              type="button"
              aria-label="Share artwork"
              onClick={() => onShare(artwork)}
              style={{
                border: 'none',
                background: 'rgba(51, 41, 34, 0.06)',
                width: '34px',
                height: '34px',
                borderRadius: '999px',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--ink-secondary)',
                cursor: 'pointer',
                flexShrink: 0,
              }}
            >
              <Share2 size={15} />
            </button>
          </div>

          {/* Rating */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              marginTop: '10px',
            }}
          >
            <div style={{ display: 'inline-flex', gap: '2px', color: '#d49a3a' }}>
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
              {artwork.rating} ({artwork.reviews} reviews)
            </span>
          </div>

          {/* Price */}
          <div
            style={{
              marginTop: '14px',
              fontSize: '24px',
              fontWeight: 700,
              color: 'var(--ink-primary)',
              letterSpacing: '-0.02em',
            }}
          >
            ${livePrice.toFixed(2)}
          </div>

          {/* Medium Selector Pills */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              marginTop: '14px',
              flexWrap: 'wrap',
            }}
          >
            {MEDIUMS.map((m) => {
              const active = selectedMedium === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSelectedMedium(m.id)}
                  style={{
                    border: active ? 'none' : '1px solid rgba(51, 41, 34, 0.12)',
                    borderRadius: '999px',
                    padding: '8px 15px',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    cursor: 'pointer',
                    background: active ? 'var(--accent-espresso)' : 'rgba(255, 255, 255, 0.55)',
                    color: active ? '#faf6f0' : 'var(--ink-primary)',
                    transition: 'all 0.16s ease',
                  }}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {/* Size Dropdown Row */}
          <div
            style={{
              marginTop: '14px',
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 14px',
              height: '44px',
              borderRadius: '14px',
              background: 'rgba(255, 255, 255, 0.52)',
              border: '1px solid rgba(51, 41, 34, 0.1)',
            }}
          >
            <span style={{ fontSize: '13px', color: 'var(--ink-muted)', fontWeight: 500 }}>
              Size
            </span>
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <select
                aria-label="Select print size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                style={{
                  appearance: 'none',
                  border: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--ink-primary)',
                  paddingRight: '20px',
                  cursor: 'pointer',
                  outline: 'none',
                }}
              >
                {SIZES.map((sz) => (
                  <option key={sz.id} value={sz.id}>
                    {sz.label}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={15}
                color="var(--ink-secondary)"
                style={{ position: 'absolute', right: 0, pointerEvents: 'none' }}
              />
            </div>
          </div>

          <p
            style={{
              margin: '12px 0 0',
              fontSize: '12.5px',
              lineHeight: 1.45,
              color: 'var(--ink-secondary)',
            }}
          >
            {artwork.description}
          </p>
        </div>

        {/* Bottom CTA & Free Shipping */}
        <div style={{ marginTop: '18px' }}>
          <button type="button" className="primary-cta" onClick={handleAdd}>
            {justAdded ? (
              <>
                <Check size={17} />
                <span>Added to Bag</span>
              </>
            ) : (
              <span>Add to Bag</span>
            )}
          </button>

          <div
            style={{
              marginTop: '10px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 500,
              color: 'var(--ink-secondary)',
            }}
          >
            <Truck size={14} strokeWidth={1.8} />
            <span>Free Shipping • 30-Day Money-Back Guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}
