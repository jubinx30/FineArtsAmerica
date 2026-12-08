import { ArrowRight, Check } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function ChooseSellerProductsScreen() {
  const { products, sellerDraft, setSellerDraft, push } = useMarketplace();

  const toggleProduct = (product) => {
    setSellerDraft((prev) => {
      const exists = prev.selectedProducts.includes(product.id);
      const nextSelected = exists
        ? prev.selectedProducts.filter((id) => id !== product.id)
        : [...prev.selectedProducts, product.id];
      const nextPrices = { ...prev.productPrices };
      if (!exists && !nextPrices[product.id]) {
        nextPrices[product.id] = product.basePrice;
      }
      return {
        ...prev,
        selectedProducts: nextSelected,
        productPrices: nextPrices,
      };
    });
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Choose Products"
        subtitle={`Step 2 of 4 · ${sellerDraft.selectedProducts.length} selected`}
      />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '10px' }}>
        <p style={{ margin: '0 0 4px', fontSize: '13px', color: 'var(--text-secondary)' }}>
          Enable the print & lifestyle formats collectors can buy for &ldquo;{sellerDraft.title || 'your artwork'}&rdquo;.
        </p>

        {products.map((product) => {
          const active = sellerDraft.selectedProducts.includes(product.id);
          return (
            <button
              key={product.id}
              onClick={() => toggleProduct(product)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '12px',
                padding: '13px 14px',
                borderRadius: '14px',
                background: active ? 'var(--accent-soft)' : 'var(--bg-card)',
                border: `1px solid ${active ? 'var(--accent)' : 'var(--border-subtle)'}`,
                textAlign: 'left',
              }}
            >
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{product.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {product.group} · Suggested {formatCurrency(product.basePrice)}
                </div>
              </div>
              <div
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '8px',
                  background: active ? 'var(--accent)' : 'var(--bg-elevated)',
                  color: '#fff',
                  border: `1px solid ${active ? 'var(--accent)' : 'var(--border-strong)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {active && <Check size={14} />}
              </div>
            </button>
          );
        })}

        <button
          className="btn-primary"
          disabled={sellerDraft.selectedProducts.length === 0}
          onClick={() => push('SetPrices')}
          style={{ marginTop: '8px' }}
        >
          Next: Set Prices
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
