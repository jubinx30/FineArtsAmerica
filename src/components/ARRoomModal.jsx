import { useEffect, useRef, useState } from 'react';
import { Camera, Move, RotateCcw, ShoppingBag, Sparkles, X } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';

const ROOM_SCENES = [
  {
    id: 'living',
    label: 'Gallery Living',
    wallBg: 'linear-gradient(180deg, #ede9e0 0%, #ded7ca 68%, #c7beb0 68.5%, #9f8c74 100%)',
    sofaColor: '#5b5349',
    accentText: '#2c2823',
  },
  {
    id: 'bedroom',
    label: 'Warm Plaster',
    wallBg: 'linear-gradient(180deg, #e7ded3 0%, #d8cbbd 72%, #b7a693 72.5%, #7f6b58 100%)',
    sofaColor: '#7b6855',
    accentText: '#2b241d',
  },
  {
    id: 'evening',
    label: 'Evening Slate',
    wallBg: 'linear-gradient(180deg, #2d2c2a 0%, #201f1d 70%, #151412 70.5%, #0f0e0d 100%)',
    sofaColor: '#3f3c37',
    accentText: '#f3efe6',
  },
];

const AR_SIZES = [
  { id: '12x16', label: '12"×16"', widthPct: 34 },
  { id: '18x24', label: '18"×24"', widthPct: 46 },
  { id: '24x36', label: '24"×36"', widthPct: 58 },
  { id: '30x40', label: '30"×40"', widthPct: 68 },
];

const AR_FRAMES = [
  { id: 'obsidian', label: 'Black', swatch: '#1b1a18' },
  { id: 'walnut', label: 'Walnut', swatch: '#5a3a22' },
  { id: 'gold', label: 'Gold', swatch: '#b88b3d' },
  { id: 'unframed', label: 'Float', swatch: '#ece8df' },
];

export function ARRoomModal({
  open,
  onClose,
  artwork,
  initialFrame = 'obsidian',
  initialMat = 'crisp-white',
  onChooseProduct = null,
}) {
  const { push } = useMarketplace();
  const [useCamera, setUseCamera] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [sceneId, setSceneId] = useState('living');
  const [sizeId, setSizeId] = useState('18x24');
  const [frameId, setFrameId] = useState(initialFrame || artwork?.frameStyle || 'obsidian');
  const [withMat, setWithMat] = useState(initialMat !== 'none');
  const [offset, setOffset] = useState({ x: 0, y: -22 });
  const [isDragging, setIsDragging] = useState(false);

  const videoRef = useRef(null);
  const dragRef = useRef(null);

  useEffect(() => {
    if (!open || !useCamera) return undefined;

    let activeStream = null;
    let cancelled = false;

    const startCamera = async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          throw new Error('Camera API unavailable in this browser.');
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        activeStream = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
        setCameraError('');
      } catch {
        if (!cancelled) {
          setCameraError('Camera access unavailable — using interactive room preview.');
          setUseCamera(false);
        }
      }
    };

    startCamera();

    return () => {
      cancelled = true;
      if (activeStream) {
        activeStream.getTracks().forEach((t) => t.stop());
      }
    };
  }, [open, useCamera]);

  if (!open || !artwork) return null;

  const activeScene = ROOM_SCENES.find((s) => s.id === sceneId) || ROOM_SCENES[0];
  const activeSize = AR_SIZES.find((s) => s.id === sizeId) || AR_SIZES[1];

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: offset.x,
      originY: offset.y,
    };
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setOffset({
      x: Math.max(-110, Math.min(110, dragRef.current.originX + dx)),
      y: Math.max(-150, Math.min(110, dragRef.current.originY + dy)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current = null;
    setIsDragging(false);
  };

  const handleClose = () => {
    setUseCamera(false);
    onClose();
  };

  const handleCustomize = () => {
    handleClose();
    if (onChooseProduct) {
      onChooseProduct();
    } else {
      push('ChooseProduct', { artworkId: artwork.id });
    }
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 70,
        display: 'flex',
        flexDirection: 'column',
        background: '#121110',
        color: '#ffffff',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      {/* Top Overlay Header */}
      <div
        style={{
          padding: '48px 14px 10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          background: 'linear-gradient(180deg, rgba(12,11,10,0.78) 0%, rgba(12,11,10,0) 100%)',
          zIndex: 5,
        }}
      >
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '10.5px', letterSpacing: '0.12em', textTransform: 'uppercase', color: '#e5c47d', fontWeight: 700 }}>
            <Sparkles size={12} /> AR Room View
          </div>
          <div style={{ fontSize: '14px', fontWeight: 600, marginTop: '2px' }}>{artwork.title}</div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={() => {
              setCameraError('');
              setUseCamera((c) => !c);
            }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '7px 11px',
              borderRadius: '999px',
              background: useCamera ? 'var(--accent)' : 'rgba(255,255,255,0.16)',
              color: '#ffffff',
              fontSize: '11.5px',
              fontWeight: 600,
              backdropFilter: 'blur(8px)',
            }}
          >
            <Camera size={13} />
            {useCamera ? 'Live AR On' : 'Use Camera'}
          </button>

          <button
            onClick={() => setOffset({ x: 0, y: -22 })}
            aria-label="Reset artwork position"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.16)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <RotateCcw size={14} />
          </button>

          <button
            onClick={handleClose}
            aria-label="Close AR view"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* AR Stage */}
      <div
        style={{
          position: 'relative',
          flex: 1,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: activeScene.wallBg,
        }}
      >
        {useCamera ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        ) : (
          /* Minimalist Room Silhouette for Scale Reference */
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              bottom: 0,
              left: '50%',
              transform: 'translateX(-50%)',
              width: '86%',
              height: '31%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              pointerEvents: 'none',
            }}
          >
            <div
              style={{
                width: '92%',
                height: '62px',
                borderTopLeftRadius: '14px',
                borderTopRightRadius: '14px',
                background: activeScene.sofaColor,
                boxShadow: '0 -6px 24px rgba(0,0,0,0.16)',
                opacity: 0.92,
              }}
            />
            <div
              style={{
                width: '100%',
                height: '34px',
                borderRadius: '8px 8px 0 0',
                background: activeScene.sofaColor,
                filter: 'brightness(0.88)',
              }}
            />
          </div>
        )}

        {cameraError && (
          <div
            style={{
              position: 'absolute',
              top: '10px',
              left: '16px',
              right: '16px',
              padding: '8px 12px',
              borderRadius: '10px',
              background: 'rgba(18,17,16,0.78)',
              fontSize: '11.5px',
              textAlign: 'center',
              zIndex: 4,
            }}
          >
            {cameraError}
          </div>
        )}

        {/* Draggable Framed Artwork */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          style={{
            position: 'relative',
            width: `${activeSize.widthPct}%`,
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            cursor: isDragging ? 'grabbing' : 'grab',
            touchAction: 'none',
            zIndex: 3,
            transition: isDragging ? 'none' : 'width 0.2s ease',
          }}
        >
          <div
            className={`artwork-frame ${frameId}`}
            style={{
              width: '100%',
              aspectRatio: '4 / 3.2',
              borderRadius: '2px',
              boxShadow: '0 18px 34px rgba(0,0,0,0.34), 0 4px 10px rgba(0,0,0,0.2)',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: withMat ? '8%' : '0',
                background: withMat ? '#f7f4ee' : 'transparent',
                transition: 'padding 0.18s ease',
              }}
            >
              <img src={artwork.image} alt={artwork.title} draggable={false} />
            </div>
          </div>

          {/* Drag & Dimension Pill */}
          <div
            style={{
              marginTop: '8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              padding: '4px 10px',
              borderRadius: '999px',
              background: 'rgba(18,17,16,0.72)',
              backdropFilter: 'blur(8px)',
              fontSize: '11px',
              fontWeight: 600,
              position: 'relative',
              left: '50%',
              transform: 'translateX(-50%)',
              whiteSpace: 'nowrap',
            }}
          >
            <Move size={11} />
            Drag to place · {activeSize.label}
          </div>
        </div>
      </div>

      {/* Bottom AR Control Tray */}
      <div
        style={{
          padding: '12px 14px 24px',
          background: 'rgba(18,17,16,0.94)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          zIndex: 5,
        }}
      >
        {!useCamera && (
          <div className="pill-row">
            {ROOM_SCENES.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setSceneId(scene.id)}
                style={{
                  flexShrink: 0,
                  padding: '5px 11px',
                  borderRadius: '999px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: sceneId === scene.id ? '#ffffff' : 'rgba(255,255,255,0.1)',
                  color: sceneId === scene.id ? '#121110' : '#ffffff',
                }}
              >
                {scene.label}
              </button>
            ))}
          </div>
        )}

        {/* Size & Frame Controls */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <div className="pill-row">
            {AR_SIZES.map((sz) => (
              <button
                key={sz.id}
                onClick={() => setSizeId(sz.id)}
                style={{
                  flexShrink: 0,
                  padding: '5px 9px',
                  borderRadius: '8px',
                  fontSize: '11.5px',
                  fontWeight: 600,
                  background: sizeId === sz.id ? 'var(--accent)' : 'rgba(255,255,255,0.1)',
                  color: '#ffffff',
                }}
              >
                {sz.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setWithMat((m) => !m)}
            style={{
              flexShrink: 0,
              padding: '5px 10px',
              borderRadius: '8px',
              fontSize: '11.5px',
              fontWeight: 600,
              background: withMat ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)',
              color: '#ffffff',
              border: '1px solid rgba(255,255,255,0.16)',
            }}
          >
            Mat: {withMat ? 'On' : 'Off'}
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '7px' }}>
            {AR_FRAMES.map((fr) => (
              <button
                key={fr.id}
                onClick={() => setFrameId(fr.id)}
                aria-label={`${fr.label} frame`}
                style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  background: fr.swatch,
                  border: `2px solid ${frameId === fr.id ? '#e5c47d' : 'rgba(255,255,255,0.35)'}`,
                }}
              />
            ))}
          </div>

          <button
            onClick={handleCustomize}
            style={{
              flex: 1,
              padding: '10px 14px',
              borderRadius: '11px',
              background: '#ffffff',
              color: '#121110',
              fontSize: '13px',
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <ShoppingBag size={14} />
            Customize & Buy
          </button>
        </div>
      </div>
    </div>
  );
}
