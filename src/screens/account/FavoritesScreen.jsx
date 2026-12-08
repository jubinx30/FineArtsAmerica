import { Heart } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ArtworkCard } from '../../components/ArtworkCard';
import { useMarketplace } from '../../store/MarketplaceContext';

export function FavoritesScreen() {
  const { publishedArtworks, favorites, switchTab } = useMarketplace();
  const savedWorks = publishedArtworks.filter((a) => favorites.includes(a.id));

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Favorites" subtitle={`${savedWorks.length} saved works`} />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px' }}>
        {savedWorks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '52px 16px' }}>
            <Heart size={36} color="var(--text-muted)" />
            <h3 className="serif-title" style={{ fontSize: '22px', marginTop: '12px' }}>
              No saved works yet
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '6px' }}>
              Tap the heart on any artwork to curate your personal collection.
            </p>
            <button className="btn-primary" style={{ marginTop: '14px' }} onClick={() => switchTab('home')}>
              Discover Artworks
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {savedWorks.map((art) => (
              <ArtworkCard key={art.id} artwork={art} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
