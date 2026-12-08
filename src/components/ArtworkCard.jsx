import { Heart } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';
import { formatCurrency } from '../utils/storage';

export function ArtworkCard({ artwork, compact = false, onPress = null }) {
  const { favorites, toggleFavorite, push } = useMarketplace();
  const isFav = favorites.includes(artwork.id);

  const handleOpen = () => {
    if (onPress) {
      onPress(artwork);
      return;
    }
    push('ArtworkDetail', { artworkId: artwork.id });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        background: 'var(--bg-card)',
        borderRadius: '14px',
        padding: compact ? '8px' : '10px',
        border: '1px solid var(--border-subtle)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        style={{ position: 'relative', cursor: 'pointer' }}
      >
        <div
          className={`artwork-frame ${artwork.frameStyle || 'unframed'}`}
          style={{
            width: '100%',
            aspectRatio: compact ? '4 / 4.2' : '4 / 3.4',
            borderRadius: '6px',
          }}
        >
          <img src={artwork.image} alt={artwork.title} />
        </div>
        <button
          className="icon-btn"
          aria-label={isFav ? 'Remove from favorites' : 'Save to favorites'}
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(artwork.id);
          }}
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            width: '32px',
            height: '32px',
            background: 'var(--bg-glass)',
            backdropFilter: 'blur(8px)',
          }}
        >
          <Heart
            size={15}
            fill={isFav ? 'var(--accent)' : 'none'}
            color={isFav ? 'var(--accent)' : 'var(--text-primary)'}
          />
        </button>
      </div>

      <div
        onClick={handleOpen}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        style={{ cursor: 'pointer', padding: '0 2px' }}
      >
        <div
          className="serif-title"
          style={{
            fontSize: compact ? '16px' : '18px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {artwork.title}
        </div>
        <div
          style={{
            fontSize: '12px',
            color: 'var(--text-muted)',
            marginTop: '2px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {artwork.artistName}
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '6px',
            fontSize: '12.5px',
          }}
        >
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
            From {formatCurrency(artwork.basePrice)}
          </span>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {artwork.subcategory || artwork.medium}
          </span>
        </div>
      </div>
    </div>
  );
}
