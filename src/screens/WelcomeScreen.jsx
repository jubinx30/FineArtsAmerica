import { ArrowRight } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';
import { StatusBar } from '../components/StatusBar';
import { EDITORIAL_MEDIA } from '../data/catalog';

export function WelcomeScreen({ onGetStarted }) {
  return (
    <div
      className="screen-enter"
      style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#d8cbb8',
      }}
    >
      <StatusBar overlay />

      <ArtImage
        src={EDITORIAL_MEDIA.splash.image}
        fallbackKey={EDITORIAL_MEDIA.splash.fallbackKey}
        alt="Classical marble sculpture"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center 25%',
          filter: 'sepia(14%) contrast(96%) brightness(98%)',
        }}
      />

      {/* Subtle warm gallery gradient + curved glassmorphic arc matching reference */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(242,235,224,0.28) 0%, rgba(242,235,224,0.08) 42%, rgba(242,235,224,0.78) 72%, rgba(235,225,210,0.96) 100%)',
        }}
      />

      <svg
        viewBox="0 0 393 852"
        preserveAspectRatio="none"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      >
        <circle
          cx="196"
          cy="380"
          r="210"
          fill="none"
          stroke="rgba(255,255,255,0.45)"
          strokeWidth="1.2"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          padding: '0 28px 44px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <h1
          className="serif"
          style={{
            margin: 0,
            fontSize: '46px',
            lineHeight: 0.96,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: '#2b231d',
          }}
        >
          fine art
          <br />
          america
        </h1>

        <p
          className="serif"
          style={{
            margin: '10px 0 28px',
            fontSize: '18px',
            fontStyle: 'italic',
            color: '#4e4237',
          }}
        >
          Art Lives Here
        </p>

        <button
          type="button"
          onClick={onGetStarted}
          className="glass-pill"
          style={{
            width: '100%',
            height: '52px',
            borderRadius: '999px',
            background: 'rgba(250, 245, 237, 0.82)',
            color: '#2b231d',
            fontFamily: 'var(--font-sans)',
            fontSize: '15px',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
          }}
        >
          <span>Get Started</span>
          <ArrowRight size={17} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
