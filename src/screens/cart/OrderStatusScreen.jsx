import { Check } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

const STEPS = [
  { id: 1, title: 'Order Confirmed', desc: 'Payment verified & queued for studio' },
  { id: 2, title: 'Archival Production', desc: 'Printed & custom-framed by master craftsmen' },
  { id: 3, title: 'In Transit', desc: 'Insured gallery courier on the way' },
  { id: 4, title: 'Delivered', desc: 'Signed & delivered safely' },
];

export function OrderStatusScreen({ params }) {
  const { orders } = useMarketplace();
  const order = orders.find((o) => o.id === params.orderId) || orders[0];
  const activeStep = order?.trackingStep || 1;

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Order Status" subtitle={`${order?.id} · ${order?.status}`} />

      <div className="screen-scroll" style={{ padding: '18px 18px 28px', gap: '18px' }}>
        <div
          style={{
            padding: '16px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {STEPS.map((step) => {
            const done = activeStep >= step.id;
            return (
              <div key={step.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: '24px',
                    height: '24px',
                    borderRadius: '50%',
                    background: done ? 'var(--accent)' : 'var(--bg-elevated)',
                    color: done ? '#ffffff' : 'var(--text-muted)',
                    border: `1px solid ${done ? 'var(--accent)' : 'var(--border-strong)'}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '12px',
                    fontWeight: 700,
                    flexShrink: 0,
                    marginTop: '2px',
                  }}
                >
                  {done ? <Check size={13} /> : step.id}
                </div>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: done ? 600 : 500 }}>{step.title}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{step.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {order?.items?.map((item) => (
          <div
            key={item.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              padding: '10px',
              borderRadius: '12px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{ width: '52px', height: '52px', borderRadius: '8px', objectFit: 'cover' }}
            />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: '14px', fontWeight: 600 }}>{item.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {item.productName} · {item.sizeLabel} · Qty {item.quantity}
              </div>
            </div>
            <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{formatCurrency(item.unitPrice * item.quantity)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
