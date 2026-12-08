import { ArrowRight, Globe, Layers, ShieldCheck } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';

export function SellArtIntroScreen() {
  const { push } = useMarketplace();

  const highlights = [
    { Icon: Layers, title: '15+ Museum Products', desc: 'Framed prints, canvas, metal, acrylic, pillows & totes.' },
    { Icon: Globe, title: 'Global Fulfillment', desc: 'We print, frame, pack, and ship directly to collectors.' },
    { Icon: ShieldCheck, title: 'You Set Your Markup', desc: 'Keep 100% of the profit margin you add above base cost.' },
  ];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Sell Your Art" subtitle="Independent Artist Studio" />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '18px' }}>
        <div
          style={{
            padding: '18px',
            borderRadius: '18px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.14em', color: 'var(--accent)', textTransform: 'uppercase' }}>
            For Creators
          </div>
          <h1 className="serif-title" style={{ fontSize: '30px', marginTop: '6px' }}>
            Turn your studio archive into museum editions.
          </h1>
          <p style={{ fontSize: '13.5px', lineHeight: 1.55, color: 'var(--text-secondary)', marginTop: '8px', marginBottom: 0 }}>
            Upload high-resolution works, choose eligible products, set your own prices, and publish directly to the buyer marketplace.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {highlights.map(({ Icon, title, desc }) => (
            <div
              key={title}
              style={{
                display: 'flex',
                gap: '12px',
                padding: '13px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '10px',
                  background: 'var(--accent-soft)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Icon size={18} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{title}</div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px', lineHeight: 1.45 }}>
                  {desc}
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="btn-primary" onClick={() => push('AccountType')}>
          Get Started
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
