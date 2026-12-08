import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArtImage } from '../components/ArtImage';
import { StatusBar } from '../components/StatusBar';
import { EDITORIAL_MEDIA } from '../data/catalog';

export function CollectionStoryScreen({ onBack, onExploreCollection }) {
  return (
    <div
      className="screen-enter"
      style={{
        position: 'relative',
        flex: 1,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: '#5e584a',
      }}
    >
      <StatusBar overlay light />

      <ArtImage
        src={EDITORIAL_MEDIA.collectionStory.image}
        fallbackKey={EDITORIAL_MEDIA.collectionStory.fallbackKey}
        alt="Art in Every Moment"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(20,18,14,0.34) 0%, rgba(20,18,14,0.12) 45%, rgba(20,18,14,0.68) 100%)',
        }}
      />

      {/* Top Back Button */}
      <button
        type="button"
        className="icon-circle-btn"
        aria-label="Go back"
        onClick={onBack}
        style={{
          position: 'absolute',
          top: '50px',
          left: '16px',
          zIndex: 10,
          background: 'rgba(255, 250, 243, 0.3)',
          color: '#fff',
          borderColor: 'rgba(255, 255, 255, 0.35)',
        }}
      >
        <ArrowLeft size={18} />
      </button>

      {/* Bottom Editorial Overlay */}
      <div
        style={{
          position: 'absolute',
          left: '26px',
          right: '26px',
          bottom: '54px',
          zIndex: 10,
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
            color: '#fffaf3',
            fontSize: '42px',
            lineHeight: 1.02,
            fontWeight: 500,
            textShadow: '0 4px 18px rgba(0, 0, 0, 0.45)',
          }}
        >
          Art
          <br />
          in Every
          <br />
          Moment
        </h1>

        <button
          type="button"
          onClick={onExploreCollection}
          className="glass-pill"
          style={{
            marginTop: '28px',
            padding: '13px 26px',
            borderRadius: '999px',
            background: 'rgba(250, 245, 237, 0.86)',
            color: '#2b231d',
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontWeight: 600,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            cursor: 'pointer',
          }}
        >
          <span>Explore Collection</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
