import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function SalesOrdersScreen() {
  const { orders } = useMarketplace();

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Sales & Orders" subtitle={`${orders.length} fulfilled & active`} />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '12px' }}>
        {orders.map((order) => {
          const artistShare = Math.round(order.total * 0.35);
          return (
            <div
              key={order.id}
              style={{
                padding: '14px',
                borderRadius: '14px',
                background: 'var(--bg-card)',
                border: '1px solid var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13.5px', fontWeight: 700 }}>
                <span>{order.id}</span>
                <span style={{ color: 'var(--success)' }}>+{formatCurrency(artistShare)} Royalty</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {order.date} · {order.status} · Buyer: {order.shippingAddress?.fullName}
              </div>
              {order.items?.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    paddingTop: '6px',
                    borderTop: '1px solid var(--border-subtle)',
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                  />
                  <div style={{ fontSize: '12.5px' }}>
                    <strong>{item.title}</strong> · {item.productName} ({item.sizeLabel})
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
