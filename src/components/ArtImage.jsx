import { useState } from 'react';
import { getArtworkFallback } from '../utils/artworkFallbacks';

export function ArtImage({ src, fallbackKey, alt, className = '', style = {} }) {
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? getArtworkFallback(fallbackKey) : src}
      alt={alt}
      className={className}
      style={style}
      loading="lazy"
      onError={() => {
        if (!failed) setFailed(true);
      }}
    />
  );
}
