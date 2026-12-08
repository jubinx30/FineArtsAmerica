import { Building2, ChevronRight, Palette } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';

export function AccountTypeScreen() {
  const { isSignedIn, push } = useMarketplace();

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Choose Account Type" subtitle="Step 1 of Artist Onboarding" />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '14px' }}>
        <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          Select how you want to publish and sell on Fine Art America.
        </p>

        {/* Active: Independent Artists & Photographers */}
        <button
          onClick={() => push(isSignedIn ? 'SellerProfileSetup' : 'SellerCreateAccount')}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-card)',
            border: '1.5px solid var(--accent)',
            boxShadow: 'var(--shadow-card)',
            textAlign: 'left',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'var(--accent-soft)',
                color: 'var(--accent)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Palette size={20} />
            </div>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700 }}>Artists and Photographers</div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px', lineHeight: 1.45 }}>
                Independent creators selling prints, originals, and curated home goods.
              </div>
            </div>
          </div>
          <ChevronRight size={18} color="var(--accent)" style={{ flexShrink: 0 }} />
        </button>

        {/* Disabled: Brands and Businesses */}
        <div
          aria-disabled="true"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            opacity: 0.62,
            cursor: 'not-allowed',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '12px',
                background: 'var(--bg-elevated)',
                color: 'var(--text-muted)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Building2 size={20} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span style={{ fontSize: '15px', fontWeight: 600 }}>Brands and Businesses</span>
                <span
                  style={{
                    fontSize: '10.5px',
                    fontWeight: 700,
                    padding: '3px 8px',
                    borderRadius: '999px',
                    background: 'var(--bg-elevated)',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--border-strong)',
                  }}
                >
                  Coming soon
                </span>
              </div>
              <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: 1.45 }}>
                Enterprise licensing storefronts and bulk hospitality fulfillment.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
