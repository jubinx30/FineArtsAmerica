import { useState } from 'react';
import { Camera, Check, ChevronRight, Heart, Share2, ShoppingBag } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ARRoomModal } from '../../components/ARRoomModal';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function ArtworkDetailScreen({ params }) {
  const { publishedArtworks, artists, favorites, toggleFavorite, push } = useMarketplace();
  const [shared, setShared] = useState(false);
  const [arOpen, setArOpen] = useState(false);

  const artwork = publishedArtworks.find((a) => a.id === params.artworkId) || publishedArtworks[0];
  if (!artwork) {
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <ScreenHeader title="Artwork" />
        <div style={{ padding: '24px', color: 'var(--text-muted)' }}>Artwork not found.</div>
      </div>
    );
  }

  const artist = artists.find((ar) => ar.id === artwork.artistId);
  const isFav = favorites.includes(artwork.id);

  const handleShare = () => {
    setShared(true);
    setTimeout(() => setShared(false), 1800);
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title={artwork.title}
        subtitle={artwork.artistName}
        rightSlot={
          <>
            <button className="icon-btn" onClick={handleShare} aria-label="Share artwork">
              {shared ? <Check size={16} color="var(--success)" /> : <Share2 size={16} />}
            </button>
            <button
              className="icon-btn"
              onClick={() => toggleFavorite(artwork.id)}
              aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
            >
              <Heart
                size={16}
                fill={isFav ? 'var(--accent)' : 'none'}
                color={isFav ? 'var(--accent)' : 'var(--text-primary)'}
              />
            </button>
          </>
        }
      />

      <div className="screen-scroll" style={{ padding: '16px 18px 28px', gap: '18px' }}>
        <div
          className={`artwork-frame ${artwork.frameStyle || 'unframed'}`}
          style={{ width: '100%', aspectRatio: '4 / 3.5', borderRadius: '6px', flexShrink: 0 }}
        >
          <img src={artwork.image} alt={artwork.title} />
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: '12px' }}>
            <h1 className="serif-title" style={{ fontSize: '28px' }}>
              {artwork.title}
            </h1>
            <span style={{ fontSize: '16px', fontWeight: 700, color: 'var(--accent)', flexShrink: 0 }}>
              From {formatCurrency(artwork.basePrice)}
            </span>
          </div>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
            {artwork.medium} · {artwork.year} · {artwork.orientation}
          </div>
        </div>

        {/* Artist link card (bidirectional with ArtistProfile) */}
        <button
          onClick={() => push('ArtistProfile', { artistId: artwork.artistId })}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
            <img
              src={artist?.avatar || artwork.image}
              alt={artwork.artistName}
              style={{ width: '44px', height: '44px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
            />
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>{artwork.artistName}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {artist?.location || 'Independent Studio'} · View Artist Profile
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--text-muted)" />
        </button>

        <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {artwork.description}
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '10px',
            padding: '12px',
            borderRadius: '12px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            fontSize: '12.5px',
          }}
        >
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Subject: </span>
            <strong>{artwork.subject}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Room: </span>
            <strong>{artwork.room}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Style: </span>
            <strong>{artwork.style}</strong>
          </div>
          <div>
            <span style={{ color: 'var(--text-muted)' }}>Products: </span>
            <strong>{artwork.availableProducts?.length || 1} formats</strong>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {(artwork.tags || []).map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '11.5px',
                padding: '5px 10px',
                borderRadius: '999px',
                background: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              #{tag}
            </span>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
          <button
            className="btn-primary"
            onClick={() => push('ChooseProduct', { artworkId: artwork.id })}
          >
            <ShoppingBag size={16} />
            Choose Product & Customize
          </button>
          <button className="btn-secondary" onClick={() => setArOpen(true)}>
            <Camera size={15} />
            View in Your Room (AR)
          </button>
          <button className="btn-secondary" onClick={() => toggleFavorite(artwork.id)}>
            <Heart
              size={15}
              fill={isFav ? 'var(--accent)' : 'none'}
              color={isFav ? 'var(--accent)' : 'var(--text-primary)'}
            />
            {isFav ? 'Saved in Favorites' : 'Save to Favorites'}
          </button>
        </div>
      </div>

      <ARRoomModal open={arOpen} onClose={() => setArOpen(false)} artwork={artwork} />
    </div>
  );
}
