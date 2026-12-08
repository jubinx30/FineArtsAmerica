import { useState } from 'react';
import { ArrowLeft, ShoppingBag, Heart, ChevronRight } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';

export function SavedScreen({
  artworks,
  artists,
  savedIds,
  followedArtistIds,
  bagCount,
  onBack,
  onOpenBag,
  onToggleSave,
  onOpenArtwork,
  onOpenArtist,
}) {
  const [tab, setTab] = useState('artworks');

  const savedArtworks = artworks.filter((a) => savedIds.includes(a.id));
  const artistList = Object.values(artists);

  return (
    <div className="screen-scroll screen-enter" style={{ padding: '4px 18px 98px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 0 12px',
        }}
      >
        <button type="button" className="icon-circle-btn" aria-label="Go back" onClick={onBack}>
          <ArrowLeft size={18} />
        </button>

        <h1 className="serif" style={{ margin: 0, fontSize: '23px', fontWeight: 600 }}>
          Saved Art
        </h1>

        <button
          type="button"
          className="icon-circle-btn"
          aria-label="Open bag"
          onClick={onOpenBag}
          style={{ position: 'relative' }}
        >
          <ShoppingBag size={17} />
          {bagCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-3px',
                right: '-3px',
                minWidth: '16px',
                height: '16px',
                borderRadius: '999px',
                background: 'var(--accent-espresso)',
                color: '#fff',
                fontSize: '9.5px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
              }}
            >
              {bagCount}
            </span>
          )}
        </button>
      </header>

      {/* Segmented Underline Tabs */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          borderBottom: '1px solid rgba(51, 41, 34, 0.1)',
          marginBottom: '16px',
        }}
      >
        {[
          { id: 'artworks', label: 'Artworks' },
          { id: 'artists', label: 'Artists' },
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              style={{
                border: 'none',
                background: 'transparent',
                padding: '10px 0',
                fontFamily: 'var(--font-sans)',
                fontSize: '13.5px',
                fontWeight: active ? 700 : 500,
                color: active ? 'var(--ink-primary)' : 'var(--ink-muted)',
                borderBottom: active ? '2px solid var(--accent-espresso)' : '2px solid transparent',
                cursor: 'pointer',
              }}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === 'artworks' ? (
        savedArtworks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 16px', color: 'var(--ink-muted)', fontSize: '13.5px' }}>
            Tap the heart icon on any artwork to curate your personal collection.
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {savedArtworks.map((art) => (
              <div
                key={art.id}
                onClick={() => onOpenArtwork(art.id)}
                style={{
                  position: 'relative',
                  aspectRatio: '1 / 1.08',
                  borderRadius: '18px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  boxShadow: '0 6px 18px rgba(43, 35, 29, 0.08)',
                  background: '#e5dac9',
                }}
              >
                <ArtImage
                  src={art.image}
                  fallbackKey={art.fallbackKey}
                  alt={art.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <button
                  type="button"
                  aria-label={`Remove ${art.title} from saved`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleSave(art.id);
                  }}
                  style={{
                    position: 'absolute',
                    top: '9px',
                    right: '9px',
                    width: '28px',
                    height: '28px',
                    borderRadius: '999px',
                    border: 'none',
                    background: 'rgba(255, 250, 243, 0.88)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#2b231d',
                    cursor: 'pointer',
                  }}
                >
                  <Heart size={14} fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        )
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {artistList.map((artist) => {
            const isFollowed = followedArtistIds.includes(artist.id);
            return (
              <button
                key={artist.id}
                type="button"
                onClick={() => onOpenArtist(artist.id)}
                style={{
                  width: '100%',
                  textAlign: 'left',
                  padding: '12px',
                  borderRadius: '18px',
                  background: 'rgba(255, 250, 243, 0.74)',
                  border: '1px solid rgba(255, 255, 255, 0.75)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  cursor: 'pointer',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                  <ArtImage
                    src={artist.avatar}
                    fallbackKey={artist.avatarFallback}
                    alt={artist.name}
                    style={{
                      width: '48px',
                      height: '48px',
                      borderRadius: '999px',
                      objectFit: 'cover',
                      flexShrink: 0,
                    }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: 'var(--ink-primary)' }}>
                      {artist.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                      {artist.role} • {isFollowed ? 'Following' : `${artist.followers} followers`}
                    </div>
                  </div>
                </div>
                <ChevronRight size={16} color="var(--ink-muted)" />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
