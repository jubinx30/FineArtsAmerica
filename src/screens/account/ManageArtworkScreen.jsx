import { Edit3, Eye, EyeOff, Plus } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function ManageArtworkScreen() {
  const {
    user,
    artworks,
    loadArtworkIntoSellerDraft,
    startNewSellerDraft,
    toggleArtworkPublish,
    push,
  } = useMarketplace();

  const studioWorks = artworks.filter(
    (a) => a.artistId === (user?.artistId || 'artist-seller-1') || a.isSellerManaged
  );

  const displayList = studioWorks.length > 0 ? studioWorks : artworks.slice(0, 2);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Manage Artwork"
        subtitle={`${displayList.length} listings`}
        rightSlot={
          <button
            className="icon-btn"
            onClick={() => {
              startNewSellerDraft();
              push('UploadArtwork');
            }}
            aria-label="Upload new artwork"
          >
            <Plus size={16} />
          </button>
        }
      />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '12px' }}>
        {displayList.map((work) => {
          const isPublished = work.published !== false;
          return (
            <div
              key={work.id}
              style={{
                padding: '12px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <img
                  src={work.image}
                  alt={work.title}
                  style={{ width: '64px', height: '64px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="serif-title" style={{ fontSize: '18px' }}>
                    {work.title}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    From {formatCurrency(work.basePrice)} · {work.availableProducts?.length || 1} products
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      marginTop: '4px',
                      fontSize: '10.5px',
                      fontWeight: 700,
                      padding: '2px 8px',
                      borderRadius: '999px',
                      background: isPublished ? 'var(--success-soft)' : 'var(--bg-elevated)',
                      color: isPublished ? 'var(--success)' : 'var(--text-muted)',
                    }}
                  >
                    {isPublished ? 'Published' : 'Unpublished'}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  className="btn-secondary"
                  style={{ padding: '8px 10px', fontSize: '12.5px' }}
                  onClick={() => {
                    loadArtworkIntoSellerDraft(work);
                    push('UploadArtwork');
                  }}
                >
                  <Edit3 size={14} /> Edit
                </button>
                <button
                  className="btn-secondary"
                  style={{ padding: '8px 10px', fontSize: '12.5px' }}
                  onClick={() => toggleArtworkPublish(work.id)}
                >
                  {isPublished ? <EyeOff size={14} /> : <Eye size={14} />}
                  {isPublished ? 'Unpublish' : 'Republish'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
