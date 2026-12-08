import { useState } from 'react';
import { ArrowLeft, Share2, Heart } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';
import { StatusBar } from '../components/StatusBar';

export function ArtistProfileScreen({
  artist,
  artworks,
  savedIds,
  isFollowed,
  onBack,
  onToggleFollow,
  onToggleSave,
  onOpenArtwork,
  onShare,
}) {
  const [tab, setTab] = useState('gallery');

  const artistWorks = artworks.filter((a) => a.artistId === artist.id);

  return (
    <div className="screen-scroll screen-enter" style={{ paddingBottom: '98px' }}>
      {/* Banner */}
      <div style={{ position: 'relative', height: '198px', background: '#d8cbb8' }}>
        <StatusBar overlay light />
        <ArtImage
          src={artist.banner}
          fallbackKey={artist.bannerFallback}
          alt={`${artist.name} studio`}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, rgba(20,16,12,0.35) 0%, rgba(20,16,12,0.08) 65%, rgba(242,235,224,0.4) 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            top: '50px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
          }}
        >
          <button type="button" className="icon-circle-btn" aria-label="Go back" onClick={onBack}>
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Share artist profile"
            onClick={() => onShare(artist)}
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Overlapping Avatar & Profile Header */}
      <div style={{ padding: '0 20px', marginTop: '-38px', position: 'relative', zIndex: 5 }}>
        <div
          style={{
            width: '78px',
            height: '78px',
            borderRadius: '999px',
            padding: '3px',
            background: '#faf5ec',
            boxShadow: '0 8px 20px rgba(43, 35, 29, 0.16)',
          }}
        >
          <ArtImage
            src={artist.avatar}
            fallbackKey={artist.avatarFallback}
            alt={artist.name}
            style={{
              width: '100%',
              height: '100%',
              borderRadius: '999px',
              objectFit: 'cover',
              display: 'block',
            }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            marginTop: '10px',
          }}
        >
          <div>
            <h1 className="serif" style={{ margin: 0, fontSize: '26px', fontWeight: 600, lineHeight: 1.05 }}>
              {artist.name}
            </h1>
            <div style={{ fontSize: '12px', color: 'var(--ink-muted)', marginTop: '3px' }}>
              {artist.role}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFollow(artist.id)}
            style={{
              border: isFollowed ? 'none' : '1px solid rgba(51, 41, 34, 0.2)',
              borderRadius: '999px',
              padding: '8px 18px',
              fontFamily: 'var(--font-sans)',
              fontSize: '12.5px',
              fontWeight: 600,
              cursor: 'pointer',
              background: isFollowed ? 'var(--accent-espresso)' : 'rgba(255, 250, 243, 0.85)',
              color: isFollowed ? '#faf6f0' : 'var(--ink-primary)',
              flexShrink: 0,
            }}
          >
            {isFollowed ? 'Following' : 'Follow'}
          </button>
        </div>

        {/* Profile Tabs */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            borderBottom: '1px solid rgba(51, 41, 34, 0.1)',
            marginTop: '16px',
            marginBottom: '14px',
          }}
        >
          {[
            { id: 'gallery', label: 'Gallery' },
            { id: 'about', label: 'About' },
            { id: 'collections', label: 'Collections' },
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
                  padding: '9px 0',
                  fontFamily: 'var(--font-sans)',
                  fontSize: '13px',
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

        {/* Tab Content */}
        {tab === 'gallery' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {artistWorks.map((art) => {
              const isSaved = savedIds.includes(art.id);
              return (
                <div
                  key={art.id}
                  onClick={() => onOpenArtwork(art.id)}
                  style={{
                    position: 'relative',
                    aspectRatio: '1 / 1.06',
                    borderRadius: '16px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    background: '#e5dac9',
                    boxShadow: '0 6px 16px rgba(43, 35, 29, 0.08)',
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
                    aria-label={isSaved ? 'Remove from saved' : 'Save artwork'}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleSave(art.id);
                    }}
                    style={{
                      position: 'absolute',
                      top: '8px',
                      right: '8px',
                      width: '26px',
                      height: '26px',
                      borderRadius: '999px',
                      border: 'none',
                      background: 'rgba(255, 250, 243, 0.86)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: isSaved ? '#9c3d32' : '#2b231d',
                      cursor: 'pointer',
                    }}
                  >
                    <Heart size={13} fill={isSaved ? 'currentColor' : 'none'} />
                  </button>
                </div>
              );
            })}
          </div>
        )}

        {tab === 'about' && (
          <div
            style={{
              padding: '16px',
              borderRadius: '18px',
              background: 'rgba(255, 250, 243, 0.72)',
              border: '1px solid rgba(255, 255, 255, 0.7)',
            }}
          >
            <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.55, color: 'var(--ink-secondary)' }}>
              {artist.bio}
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '10px',
                marginTop: '16px',
                paddingTop: '14px',
                borderTop: '1px solid rgba(51, 41, 34, 0.08)',
                textAlign: 'center',
              }}
            >
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{artist.artworksCount}</div>
                <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>Artworks</div>
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>{artist.followers}</div>
                <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>Followers</div>
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: 700 }}>4.9 ★</div>
                <div style={{ fontSize: '11px', color: 'var(--ink-muted)' }}>Rating</div>
              </div>
            </div>
          </div>
        )}

        {tab === 'collections' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {artist.collections.map((col) => (
              <div
                key={col.id}
                onClick={() => setTab('gallery')}
                style={{
                  padding: '12px 14px',
                  borderRadius: '16px',
                  background: 'rgba(255, 250, 243, 0.75)',
                  border: '1px solid rgba(255, 255, 255, 0.7)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  cursor: 'pointer',
                }}
              >
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700 }}>{col.title}</div>
                  <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '2px' }}>
                    {col.count} curated prints
                  </div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--ink-secondary)' }}>
                  View →
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
