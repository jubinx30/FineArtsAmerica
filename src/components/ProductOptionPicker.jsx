export function ProductOptionPicker({ label, options, selectedId, onSelect, showSwatch = false }) {
  if (!options || options.length === 0) return null;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', letterSpacing: '0.03em' }}>
        {label}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {options.map((opt) => {
          const active = opt.id === selectedId;
          const deltaLabel =
            opt.priceDelta > 0 ? `+$${opt.priceDelta}` : opt.priceDelta < 0 ? `-$${Math.abs(opt.priceDelta)}` : null;

          return (
            <button
              key={opt.id}
              onClick={() => onSelect(opt.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '9px 12px',
                borderRadius: '10px',
                fontSize: '12.5px',
                fontWeight: active ? 600 : 500,
                background: active ? 'var(--btn-primary-bg)' : 'var(--bg-secondary)',
                color: active ? 'var(--btn-primary-text)' : 'var(--text-primary)',
                border: `1px solid ${active ? 'var(--btn-primary-bg)' : 'var(--border-strong)'}`,
                transition: 'all 0.16s ease',
              }}
            >
              {showSwatch && opt.swatch && (
                <span
                  style={{
                    width: '12px',
                    height: '12px',
                    borderRadius: '50%',
                    background: opt.swatch,
                    border: '1px solid rgba(128,128,128,0.45)',
                    flexShrink: 0,
                  }}
                />
              )}
              <span>{opt.label}</span>
              {deltaLabel && (
                <span style={{ opacity: active ? 0.85 : 0.65, fontSize: '11px' }}>{deltaLabel}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
