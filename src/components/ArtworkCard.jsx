import { Heart } from 'lucide-react';
import { ArtImage } from './ArtImage';

export function ArtworkCard({
  artwork,
  isSaved,
  onToggleSave,
  onOpen,
  aspectRatio = '4 / 4.2',
  showTopHeart = true,
  showBottomHeart = true,
}) {
  return (
    <article
      onClick={() => onOpen(artwork.id)}
      style={{
        background: 'rgba(255, 250, 243, 0.7)',
        borderRadius: '18px',
        padding: '7px',
        border: '1px solid rgba(255, 255, 255, 0.75)',
        boxShadow: '0 6px 18px rgba(43, 35, 29, 0.06)',
        cursor: 'pointer',
        transition: 'transform 0.16s ease',
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          aspectRatio,
          borderRadius: '13px',
          overflow: 'hidden',
          background: '#e4dacb',
        }}
      >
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
        {showTopHeart && (
          <button
            type="button"
            aria-label={isSaved ? `Remove ${artwork.title} from saved` : `Save ${artwork.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(artwork.id);
            }}
            style={{
              position: 'absolute',
              top: '8px',
              right: '8px',
              width: '26px',
              height: '26px',
              borderRadius: '999px',
              border: 'none',
              background: 'rgba(255, 250, 243, 0.85)',
              backdropFilter: 'blur(8px)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: isSaved ? '#9c3d32' : '#3d3229',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <Heart size={13} fill={isSaved ? 'currentColor' : 'none'} strokeWidth={2} />
          </button>
        )}
      </div>

      <div
        style={{
          padding: '8px 4px 4px',
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          gap: '6px',
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: '12.5px',
              fontWeight: 600,
              color: 'var(--ink-primary)',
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
              fontWeight: 600,
              color: 'var(--ink-secondary)',
              marginTop: '2px',
            }}
          >
            ${artwork.price.toFixed(2)}
          </div>
        </div>

        {showBottomHeart && (
          <button
            type="button"
            aria-label={isSaved ? `Unsave ${artwork.title}` : `Save ${artwork.title}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(artwork.id);
            }}
            style={{
              border: 'none',
              background: 'transparent',
              padding: '2px',
              color: isSaved ? '#9c3d32' : 'var(--ink-secondary)',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} strokeWidth={1.85} />
          </button>
        )}
      </div>
    </article>
  );
}
