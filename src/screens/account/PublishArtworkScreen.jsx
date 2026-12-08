import { useState } from 'react';
import { CheckCircle2, Eye, LayoutDashboard } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function PublishArtworkScreen() {
  const { sellerDraft, publishSellerArtwork, replace, switchTab } = useMarketplace();
  const [publishedId, setPublishedId] = useState(null);

  const prices = Object.values(sellerDraft.productPrices).filter((p) => Number(p) > 0);
  const startingPrice = prices.length ? Math.min(...prices) : 95;

  const handlePublish = () => {
    const id = publishSellerArtwork();
    setPublishedId(id);
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title={publishedId ? 'Published Live' : 'Review & Publish'}
        subtitle={publishedId ? 'Now visible in Buyer Gallery' : 'Step 4 of 4 · Final Preview'}
      />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '16px' }}>
        {publishedId ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', paddingTop: '10px' }}>
            <div style={{ textAlign: 'center' }}>
              <CheckCircle2 size={46} color="var(--success)" />
              <h2 className="serif-title" style={{ fontSize: '28px', marginTop: '10px' }}>
                Artwork is Live!
              </h2>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.5 }}>
                Collectors can now discover, favorite, customize, and purchase this piece across Home, Browse, and Search.
              </p>
            </div>

            <button
              className="btn-primary"
              onClick={() => switchTab('home', 'ArtworkDetail', { artworkId: publishedId })}
            >
              <Eye size={16} />
              View Live in Buyer Gallery
            </button>

            <button className="btn-secondary" onClick={() => replace('SellerDashboard')}>
              <LayoutDashboard size={16} />
              Open Seller Dashboard
            </button>
          </div>
        ) : (
          <>
            <div
              className="artwork-frame walnut"
              style={{ width: '100%', aspectRatio: '4 / 3', borderRadius: '6px', flexShrink: 0 }}
            >
              <img src={sellerDraft.image} alt={sellerDraft.title} />
            </div>

            <div
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '6px',
              }}
            >
              <h2 className="serif-title" style={{ fontSize: '24px' }}>
                {sellerDraft.title || 'Untitled Studio Study'}
              </h2>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)' }}>
                {sellerDraft.medium} · {sellerDraft.subject} · Starting at {formatCurrency(startingPrice)}
              </div>
              <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {sellerDraft.description}
              </p>
              <div style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 600, marginTop: '4px' }}>
                Enabled on {sellerDraft.selectedProducts.length} product formats
              </div>
            </div>

            <button className="btn-primary" onClick={handlePublish}>
              Publish to Marketplace
            </button>
          </>
        )}
      </div>
    </div>
  );
}
