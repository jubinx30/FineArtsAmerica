import { ArrowLeft } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';

export function ScreenHeader({ title, subtitle = null, onBack = null, rightSlot = null, showBack = true }) {
  const { canGoBack, pop } = useMarketplace();
  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      pop();
    }
  };
  const displayBack = showBack && (Boolean(onBack) || canGoBack);

  return (
    <header className="screen-header">
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0, flex: 1 }}>
        {displayBack && (
          <button className="icon-btn" onClick={handleBack} aria-label="Go back">
            <ArrowLeft size={18} />
          </button>
        )}
        <div style={{ minWidth: 0 }}>
          <h2
            className="serif-title"
            style={{
              fontSize: '21px',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <div
              style={{
                fontSize: '11.5px',
                color: 'var(--text-muted)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {subtitle}
            </div>
          )}
        </div>
      </div>
      {rightSlot && <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>{rightSlot}</div>}
    </header>
  );
}
