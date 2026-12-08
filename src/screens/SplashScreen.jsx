import { useEffect } from 'react';
import { ArrowRight } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';

export function SplashScreen() {
  const { setSplashDone } = useMarketplace();

  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashDone(true);
    }, 1600);
    return () => clearTimeout(timer);
  }, [setSplashDone]);

  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '74px 26px 40px',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <div>
        <div
          style={{
            fontSize: '11px',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: 'var(--accent)',
            fontWeight: 600,
          }}
        >
          Museum-Grade Marketplace
        </div>
        <h1 className="serif-title" style={{ fontSize: '42px', marginTop: '12px' }}>
          Fine Art
          <br />
          America
        </h1>
        <p
          style={{
            marginTop: '12px',
            fontSize: '14px',
            lineHeight: 1.55,
            color: 'var(--text-secondary)',
            maxWidth: '280px',
          }}
        >
          Discover original works, custom-framed prints, and home objects from independent artists.
        </p>
      </div>

      <div
        className="artwork-frame gold"
        style={{
          width: '100%',
          aspectRatio: '4 / 3',
          borderRadius: '4px',
        }}
      >
        <img src="/artworks/horse-hero.jpg" alt="Monochrome Stallion featured study" />
      </div>

      <button className="btn-primary" onClick={() => setSplashDone(true)}>
        Enter Gallery
        <ArrowRight size={16} />
      </button>
    </div>
  );
}
