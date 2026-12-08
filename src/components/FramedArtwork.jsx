import React from 'react';

export function FramedArtwork({
  src,
  alt,
  frameStyle = 'gold',
  width = '100%',
  aspectRatio = '4 / 3',
  className = '',
}) {
  const frameClass = `artwork-frame frame-${frameStyle} ${className}`.trim();

  return (
    <div className={frameClass} style={{ width }}>
      <div
        className="artwork-frame-inner"
        style={{ width: '100%', aspectRatio }}
      >
        <img src={src} alt={alt} loading="lazy" />
      </div>
    </div>
  );
}
