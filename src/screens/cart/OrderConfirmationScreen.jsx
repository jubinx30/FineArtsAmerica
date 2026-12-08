import { CheckCircle2, Package } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function OrderConfirmationScreen({ params }) {
  const { orders, push, resetTab, switchTab } = useMarketplace();
  const order = params.order || orders.find((o) => o.id === params.orderId) || orders[0];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Order Confirmed"
        subtitle={order?.id}
        onBack={() => {
          resetTab('cart');
          switchTab('home');
        }}
      />

      <div className="screen-scroll" style={{ padding: '22px 18px 28px', gap: '18px' }}>
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <CheckCircle2 size={48} color="var(--success)" />
          <h1 className="serif-title" style={{ fontSize: '28px', marginTop: '10px' }}>
            Thank you for collecting
          </h1>
          <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '6px', lineHeight: 1.5 }}>
            Order <strong>{order?.id}</strong> is now queued for museum-grade archival production.
          </p>
        </div>

        {order && (
          <div
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '13px',
            }}
          >
            <div style={{ fontWeight: 600 }}>Shipping To</div>
            <div style={{ color: 'var(--text-secondary)' }}>
              {order.shippingAddress?.fullName}
              <br />
              {order.shippingAddress?.street}
              <br />
              {order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zip}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                paddingTop: '8px',
                borderTop: '1px solid var(--border-subtle)',
                fontWeight: 700,
              }}
            >
              <span>Total Paid</span>
              <span>{formatCurrency(order.total)}</span>
            </div>
          </div>
        )}

        <button className="btn-primary" onClick={() => push('OrderStatus', { orderId: order?.id })}>
          <Package size={16} />
          Track Order Status
        </button>

        <button
          className="btn-secondary"
          onClick={() => {
            resetTab('cart');
            switchTab('home');
          }}
        >
          Return to Home Gallery
        </button>
      </div>
    </div>
  );
}
