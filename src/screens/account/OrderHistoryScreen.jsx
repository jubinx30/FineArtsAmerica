import { ChevronRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function OrderHistoryScreen() {
  const { orders, push } = useMarketplace();

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Order History" subtitle={`${orders.length} orders`} />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '12px' }}>
        {orders.map((order) => (
          <button
            key={order.id}
            onClick={() => push('OrderStatus', { orderId: order.id })}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--bg-card)',
              border: '1px solid var(--border-subtle)',
              boxShadow: 'var(--shadow-card)',
              textAlign: 'left',
              gap: '12px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <img
                src={order.items?.[0]?.image || '/artworks/horse-hero.jpg'}
                alt={order.id}
                style={{ width: '50px', height: '50px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
              />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: '14.5px', fontWeight: 700 }}>{order.id}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {order.date} · {order.status}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
              <span style={{ fontSize: '14px', fontWeight: 700 }}>{formatCurrency(order.total)}</span>
              <ChevronRight size={16} color="var(--text-muted)" />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
