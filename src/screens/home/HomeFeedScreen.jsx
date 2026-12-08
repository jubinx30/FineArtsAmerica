import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Moon, Search, Sparkles, Sun } from 'lucide-react';
import { ArtworkCard } from '../../components/ArtworkCard';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function HomeFeedScreen() {
  const {
    publishedArtworks,
    artists,
    categories,
    theme,
    toggleTheme,
    push,
    switchTab,
  } = useMarketplace();

  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const carouselRef = useRef(null);

  const featuredWorks = publishedArtworks.filter((a) => a.featured);
  const heroSlides = featuredWorks.length > 0 ? featuredWorks : publishedArtworks.slice(0, 4);
  const trendingWorks = publishedArtworks.filter((a) => a.trending || a.isSellerManaged);
  const collectionNames = [...new Set(publishedArtworks.map((a) => a.collection).filter(Boolean))];

  useEffect(() => {
    if (heroSlides.length <= 1 || isPaused) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => {
        const next = (prev + 1) % heroSlides.length;
        const el = carouselRef.current;
        if (el) {
          const cardStep = el.clientWidth * 0.88 + 12;
          el.scrollTo({ left: next * cardStep, behavior: 'smooth' });
        }
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [heroSlides.length, isPaused]);

  const handleCarouselScroll = () => {
    const el = carouselRef.current;
    if (!el || heroSlides.length === 0) return;
    const cardStep = el.clientWidth * 0.88 + 12;
    const index = Math.round(el.scrollLeft / cardStep);
    setActiveSlide(Math.max(0, Math.min(heroSlides.length - 1, index)));
  };

  const scrollToSlide = (idx) => {
    const el = carouselRef.current;
    if (!el) return;
    const cardStep = el.clientWidth * 0.88 + 12;
    el.scrollTo({ left: idx * cardStep, behavior: 'smooth' });
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <header className="screen-header">
        <div>
          <div
            style={{
              fontSize: '10px',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--accent)',
              fontWeight: 700,
            }}
          >
            Fine Art America
          </div>
          <h1 className="serif-title" style={{ fontSize: '24px' }}>
            Curated Gallery
          </h1>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button className="icon-btn" onClick={() => switchTab('search')} aria-label="Search artworks">
            <Search size={17} />
          </button>
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle light and dark theme">
            {theme === 'light' ? <Moon size={17} /> : <Sun size={17} />}
          </button>
        </div>
      </header>

      <div className="screen-scroll" style={{ padding: '16px 16px 28px', gap: '22px' }}>
        {/* Featured Exhibition Slidable Cards */}
        {heroSlides.length > 0 && (
          <div style={{ flexShrink: 0 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Sparkles size={13} color="var(--accent)" />
                <span
                  style={{
                    fontSize: '11px',
                    fontWeight: 700,
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    color: 'var(--accent)',
                  }}
                >
                  Featured Exhibition
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                {heroSlides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`View featured slide ${idx + 1}`}
                    style={{
                      width: activeSlide === idx ? '16px' : '6px',
                      height: '6px',
                      borderRadius: '999px',
                      background: activeSlide === idx ? 'var(--accent)' : 'var(--border-strong)',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            <div
              ref={carouselRef}
              onScroll={handleCarouselScroll}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onTouchStart={() => setIsPaused(true)}
              onTouchEnd={() => setIsPaused(false)}
              className="pill-row"
              style={{
                gap: '12px',
                scrollSnapType: 'x mandatory',
                paddingBottom: '4px',
              }}
            >
              {heroSlides.map((slide) => (
                <div
                  key={slide.id}
                  onClick={() => push('ArtworkDetail', { artworkId: slide.id })}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && push('ArtworkDetail', { artworkId: slide.id })}
                  style={{
                    flex: '0 0 88%',
                    scrollSnapAlign: 'start',
                    cursor: 'pointer',
                    background: 'var(--bg-secondary)',
                    borderRadius: '18px',
                    padding: '12px',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                  }}
                >
                  <div
                    className={`artwork-frame ${slide.frameStyle || 'gold'}`}
                    style={{ width: '100%', aspectRatio: '4 / 3', borderRadius: '6px' }}
                  >
                    <img src={slide.image} alt={slide.title} />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-end',
                      justifyContent: 'space-between',
                      marginTop: '11px',
                      gap: '10px',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <h2
                        className="serif-title"
                        style={{
                          fontSize: '22px',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {slide.title}
                      </h2>
                      <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        {slide.artistName} · {slide.medium}
                      </div>
                    </div>
                    <div style={{ textAlign: 'right', flexShrink: 0 }}>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Prints from</div>
                      <div style={{ fontSize: '15px', fontWeight: 700 }}>{formatCurrency(slide.basePrice)}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Quick Categories */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 className="serif-title" style={{ fontSize: '20px' }}>
              Departments
            </h3>
            <button
              onClick={() => switchTab('browse')}
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--accent)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
              }}
            >
              All Categories <ArrowRight size={13} />
            </button>
          </div>
          <div className="pill-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className="pill"
                onClick={() => switchTab('browse', 'ArtworkGrid', { title: cat.name, category: cat.name })}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Curated Collections */}
        <div>
          <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '10px' }}>
            Curated Collections
          </h3>
          <div className="pill-row" style={{ gap: '10px' }}>
            {collectionNames.map((col) => {
              const sample = publishedArtworks.find((a) => a.collection === col);
              return (
                <button
                  key={col}
                  onClick={() => push('ArtworkGrid', { title: col, collection: col })}
                  style={{
                    flexShrink: 0,
                    width: '152px',
                    borderRadius: '14px',
                    overflow: 'hidden',
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    boxShadow: 'var(--shadow-card)',
                    textAlign: 'left',
                  }}
                >
                  <img
                    src={sample?.image || '/artworks/golden-tide.jpg'}
                    alt={col}
                    style={{
                      width: '100%',
                      height: '104px',
                      objectFit: 'contain',
                      background: 'var(--bg-secondary)',
                      padding: '6px',
                      display: 'block',
                    }}
                  />
                  <div style={{ padding: '8px 10px' }}>
                    <div style={{ fontSize: '12.5px', fontWeight: 600 }}>{col}</div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      Explore series
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured Artists */}
        <div>
          <h3 className="serif-title" style={{ fontSize: '20px', marginBottom: '10px' }}>
            Featured Artists
          </h3>
          <div className="pill-row" style={{ gap: '12px' }}>
            {artists.map((artist) => (
              <button
                key={artist.id}
                onClick={() => push('ArtistProfile', { artistId: artist.id })}
                style={{
                  flexShrink: 0,
                  width: '132px',
                  padding: '10px',
                  borderRadius: '14px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  gap: '7px',
                }}
              >
                <img
                  src={artist.avatar}
                  alt={artist.name}
                  style={{ width: '48px', height: '48px', borderRadius: '50%', objectFit: 'cover' }}
                />
                <div style={{ fontSize: '13px', fontWeight: 600 }}>{artist.name}</div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{artist.location}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Trending & Newly Published */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <h3 className="serif-title" style={{ fontSize: '20px' }}>
              Trending & New Arrivals
            </h3>
            <button
              onClick={() => push('ArtworkGrid', { title: 'All Gallery Works' })}
              style={{ fontSize: '12px', fontWeight: 600, color: 'var(--accent)' }}
            >
              View All
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {trendingWorks.map((art) => (
              <ArtworkCard key={art.id} artwork={art} compact />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
