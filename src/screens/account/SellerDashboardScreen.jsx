import { ChevronRight, DollarSign, Image, Package, Plus, Wallet } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function SellerDashboardScreen() {
  const { user, artworks, orders, sellerPayouts, startNewSellerDraft, push } = useMarketplace();
  const sellerWorks = artworks.filter((a) => a.artistId === (user?.artistId || 'artist-seller-1') || a.isSellerManaged);

  const actions = [
    {
      label: 'Sales & Orders',
      sub: `${orders.length} marketplace orders`,
      Icon: Package,
      onClick: () => push('SalesOrders'),
    },
    {
      label: 'Payouts',
      sub: `${formatCurrency(sellerPayouts.availableBalance)} ready to withdraw`,
      Icon: Wallet,
      onClick: () => push('Payouts'),
    },
    {
      label: 'Manage Artwork',
      sub: `${sellerWorks.length} studio listings (edit / unpublish)`,
      Icon: Image,
      onClick: () => push('ManageArtwork'),
    },
  ];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Seller Dashboard" subtitle={user?.name || 'Independent Studio'} />

      <div className="screen-scroll" style={{ padding: '16px 16px 28px', gap: '16px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          <div
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11.5px', color: 'var(--text-muted)' }}>
              <DollarSign size={13} color="var(--accent)" /> Total Earned
            </div>
            <div style={{ fontSize: '21px', fontWeight: 700, marginTop: '6px' }}>
              {formatCurrency(sellerPayouts.totalEarned)}
            </div>
          </div>

          <div
            style={{
              padding: '14px',
              borderRadius: '14px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>Active Listings</div>
            <div style={{ fontSize: '21px', fontWeight: 700, marginTop: '6px' }}>
              {sellerWorks.filter((w) => w.published !== false).length}
            </div>
          </div>
        </div>

        <button
          className="btn-primary"
          onClick={() => {
            startNewSellerDraft();
            push('UploadArtwork');
          }}
        >
          <Plus size={16} />
          Upload New Artwork
        </button>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {actions.map(({ label, sub, Icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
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
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: 'var(--accent-soft)',
                    color: 'var(--accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} />
                </div>
                <div>
                  <div style={{ fontSize: '14.5px', fontWeight: 600 }}>{label}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>
                </div>
              </div>
              <ChevronRight size={17} color="var(--text-muted)" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
