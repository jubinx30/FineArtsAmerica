import { ChevronRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function ChooseProductScreen({ params }) {
  const { publishedArtworks, products, push } = useMarketplace();
  const artwork = publishedArtworks.find((a) => a.id === params.artworkId) || publishedArtworks[0];

  const availableIds = artwork?.availableProducts || products.map((p) => p.id);
  const availableProducts = products.filter((p) => availableIds.includes(p.id));

  const groups = [...new Set(availableProducts.map((p) => p.group))];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Choose Product" subtitle={artwork?.title} />

      <div className="screen-scroll" style={{ padding: '16px 16px 28px', gap: '18px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '10px',
            borderRadius: '12px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <img
            src={artwork?.image}
            alt={artwork?.title}
            style={{ width: '52px', height: '52px', borderRadius: '8px', objectFit: 'cover' }}
          />
          <div style={{ minWidth: 0 }}>
            <div className="serif-title" style={{ fontSize: '18px' }}>
              {artwork?.title}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Select a print format or lifestyle product to customize
            </div>
          </div>
        </div>

        {groups.map((group) => (
          <div key={group} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <div
              style={{
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              {group}
            </div>
            {availableProducts
              .filter((p) => p.group === group)
              .map((product) => {
                const price = artwork?.productPrices?.[product.id] ?? product.basePrice;
                return (
                  <button
                    key={product.id}
                    onClick={() =>
                      push('CustomizeProduct', {
                        artworkId: artwork.id,
                        productId: product.id,
                      })
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '12px',
                      padding: '14px',
                      borderRadius: '14px',
                      background: 'var(--bg-card)',
                      border: '1px solid var(--border-subtle)',
                      boxShadow: 'var(--shadow-card)',
                      textAlign: 'left',
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: '14.5px', fontWeight: 600 }}>{product.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '3px', lineHeight: 1.4 }}>
                        {product.description}
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                      <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--accent)' }}>
                        {formatCurrency(price)}
                      </span>
                      <ChevronRight size={16} color="var(--text-muted)" />
                    </div>
                  </button>
                );
              })}
          </div>
        ))}
      </div>
    </div>
  );
}
