import { ArrowRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function SetPricesScreen() {
  const { products, sellerDraft, setSellerDraft, push } = useMarketplace();
  const chosen = products.filter((p) => sellerDraft.selectedProducts.includes(p.id));

  const updatePrice = (productId, value) => {
    const num = Math.max(10, Number(value) || 0);
    setSellerDraft((prev) => ({
      ...prev,
      productPrices: {
        ...prev.productPrices,
        [productId]: num,
      },
    }));
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Set Prices" subtitle="Step 3 of 4 · Retail & Markup" />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '12px' }}>
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Adjust your retail price for each format. Base fulfillment cost is deducted automatically; you keep the rest.
        </p>

        {chosen.map((product) => {
          const baseCost = Math.round(product.basePrice * 0.65);
          const retail = sellerDraft.productPrices[product.id] ?? product.basePrice;
          const profit = Math.max(0, retail - baseCost);

          return (
            <div
              key={product.id}
              style={{
                padding: '13px 14px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 600 }}>{product.name}</div>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                    Base cost {formatCurrency(baseCost)} · Your profit{' '}
                    <strong style={{ color: 'var(--success)' }}>{formatCurrency(profit)}</strong>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: 600 }}>$</span>
                  <input
                    className="form-input"
                    type="number"
                    min={baseCost}
                    value={retail}
                    onChange={(e) => updatePrice(product.id, e.target.value)}
                    style={{ width: '78px', padding: '7px 9px', textAlign: 'right', fontWeight: 700 }}
                  />
                </div>
              </div>
            </div>
          );
        })}

        <button className="btn-primary" onClick={() => push('PublishArtwork')} style={{ marginTop: '6px' }}>
          Next: Review & Publish
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
