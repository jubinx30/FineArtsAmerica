import { Search, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';
import { ArtworkCard } from '../components/ArtworkCard';
import { HOME_CATEGORIES, EDITORIAL_MEDIA } from '../data/catalog';

export function HomeScreen({
  artworks,
  savedIds,
  bagCount,
  onToggleSave,
  onOpenArtwork,
  onOpenBag,
  onOpenExplore,
  onOpenCollectionStory,
}) {
  const featured = artworks.filter((a) => a.featured).slice(0, 4);

  return (
    <div className="screen-scroll screen-enter" style={{ padding: '4px 18px 98px' }}>
      {/* Header */}
      <header
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '6px 2px 14px',
        }}
      >
        <div
          className="serif"
          style={{
            fontSize: '25px',
            lineHeight: 0.94,
            fontWeight: 600,
            color: 'var(--ink-primary)',
          }}
        >
          fine art
          <br />
          america
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Search artworks"
            onClick={() => onOpenExplore('All')}
          >
            <Search size={18} strokeWidth={1.85} />
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            aria-label="Open shopping bag"
            onClick={onOpenBag}
            style={{ position: 'relative' }}
          >
            <ShoppingBag size={18} strokeWidth={1.85} />
            {bagCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-3px',
                  right: '-3px',
                  minWidth: '17px',
                  height: '17px',
                  borderRadius: '999px',
                  background: 'var(--accent-espresso)',
                  color: '#fff',
                  fontSize: '10px',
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
        </div>
      </header>

      {/* Hero Banner */}
      <section
        onClick={onOpenCollectionStory}
        style={{
          position: 'relative',
          height: '204px',
          borderRadius: '24px',
          overflow: 'hidden',
          cursor: 'pointer',
          boxShadow: '0 12px 28px rgba(43, 35, 29, 0.14)',
        }}
      >
        <ArtImage
          src={EDITORIAL_MEDIA.heroBanner.image}
          fallbackKey={EDITORIAL_MEDIA.heroBanner.fallbackKey}
          alt="Discover Timeless Art"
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
              'linear-gradient(180deg, rgba(24,18,14,0.06) 0%, rgba(24,18,14,0.62) 100%)',
          }}
        />

        <div
          style={{
            position: 'absolute',
            left: '18px',
            right: '18px',
            bottom: '16px',
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <h2
            className="serif"
            style={{
              margin: 0,
              color: '#fffaf3',
              fontSize: '28px',
              lineHeight: 1.04,
              fontWeight: 500,
              textShadow: '0 2px 12px rgba(0,0,0,0.35)',
            }}
          >
            Discover
            <br />
            Timeless Art
          </h2>

          <span
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '999px',
              background: 'rgba(255, 250, 243, 0.92)',
              color: '#2b231d',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <ArrowRight size={17} strokeWidth={2} />
          </span>
        </div>
      </section>

      {/* Circular Category Quick Filters */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '10px',
          marginTop: '18px',
        }}
      >
        {HOME_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onOpenExplore(cat.filterCategory)}
            style={{
              border: 'none',
              background: 'transparent',
              padding: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
              cursor: 'pointer',
            }}
          >
            <div
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '999px',
                padding: '3px',
                background: 'rgba(255, 250, 243, 0.85)',
                border: '1px solid rgba(51, 41, 34, 0.08)',
                boxShadow: '0 4px 12px rgba(43, 35, 29, 0.08)',
              }}
            >
              <ArtImage
                src={cat.image}
                fallbackKey={cat.fallbackKey}
                alt={cat.label}
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '999px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>
            <span
              style={{
                fontSize: '11.5px',
                fontWeight: 500,
                color: 'var(--ink-secondary)',
              }}
            >
              {cat.label}
            </span>
          </button>
        ))}
      </section>

      {/* Featured Art Section */}
      <section style={{ marginTop: '22px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--ink-primary)',
            }}
          >
            Featured Art
          </h3>
          <button
            type="button"
            onClick={() => onOpenExplore('All')}
            style={{
              border: 'none',
              background: 'transparent',
              color: 'var(--ink-secondary)',
              fontSize: '12.5px',
              fontWeight: 600,
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <span>See all</span>
            <ArrowRight size={13} />
          </button>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}
        >
          {featured.map((art) => (
            <ArtworkCard
              key={art.id}
              artwork={art}
              isSaved={savedIds.includes(art.id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenArtwork}
              aspectRatio="4 / 3.4"
            />
          ))}
        </div>
      </section>

      {/* Editorial Story Banner */}
      <section
        onClick={onOpenCollectionStory}
        style={{
          marginTop: '18px',
          borderRadius: '20px',
          padding: '14px 16px',
          background: 'rgba(255, 250, 243, 0.72)',
          border: '1px solid rgba(255, 255, 255, 0.75)',
          boxShadow: '0 6px 18px rgba(43, 35, 29, 0.06)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          cursor: 'pointer',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '14px',
              background: 'var(--accent-espresso)',
              color: '#faf6f0',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <Sparkles size={19} />
          </div>
          <div>
            <div className="serif" style={{ fontSize: '18px', fontWeight: 600, lineHeight: 1.1 }}>
              Art in Every Moment
            </div>
            <div style={{ fontSize: '11.5px', color: 'var(--ink-muted)', marginTop: '2px' }}>
              Curated spring garden &amp; architectural prints
            </div>
          </div>
        </div>
        <ArrowRight size={17} color="var(--ink-secondary)" />
      </section>
    </div>
  );
}
