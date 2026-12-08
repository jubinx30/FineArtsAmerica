import { MapPin } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ArtworkCard } from '../../components/ArtworkCard';
import { useMarketplace } from '../../store/MarketplaceContext';

export function ArtistProfileScreen({ params }) {
  const { artists, publishedArtworks, push } = useMarketplace();
  const artist = artists.find((a) => a.id === params.artistId) || artists[0];

  const artistWorks = publishedArtworks.filter((a) => a.artistId === artist?.id);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title={artist?.name || 'Artist Profile'} subtitle={artist?.specialty} />

      <div className="screen-scroll" style={{ padding: '18px 16px 28px', gap: '18px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '14px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <img
            src={artist?.avatar}
            alt={artist?.name}
            style={{ width: '64px', height: '64px', borderRadius: '50%', objectFit: 'cover', flexShrink: 0 }}
          />
          <div style={{ minWidth: 0 }}>
            <h1 className="serif-title" style={{ fontSize: '24px' }}>
              {artist?.name}
            </h1>
            <div style={{ fontSize: '12px', color: 'var(--accent)', fontWeight: 500 }}>{artist?.handle}</div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                fontSize: '12px',
                color: 'var(--text-muted)',
                marginTop: '4px',
              }}
            >
              <MapPin size={12} />
              <span>{artist?.location}</span>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '8px',
            textAlign: 'center',
          }}
        >
          <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--bg-elevated)' }}>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>{artistWorks.length}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Listed Works</div>
          </div>
          <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--bg-elevated)' }}>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>{artist?.followers || '1.2k'}</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Collectors</div>
          </div>
          <div style={{ padding: '10px', borderRadius: '12px', background: 'var(--bg-elevated)' }}>
            <div style={{ fontSize: '16px', fontWeight: 700 }}>4.9 ★</div>
            <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Rating</div>
          </div>
        </div>

        <p style={{ margin: 0, fontSize: '13.5px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
          {artist?.bio}
        </p>

        <div>
          <h3 className="serif-title" style={{ fontSize: '21px', marginBottom: '10px' }}>
            Gallery Works ({artistWorks.length})
          </h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {artistWorks.map((work) => (
              <ArtworkCard
                key={work.id}
                artwork={work}
                compact
                onPress={() => push('ArtworkDetail', { artworkId: work.id })}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
