import { ChevronRight, Heart, LogOut, Moon, Package, Palette, Sun } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';

export function ProfileSettingsScreen() {
  const { user, favorites, orders, theme, toggleTheme, signOut, push } = useMarketplace();

  const rows = [
    {
      label: 'Saved Favorites',
      sub: `${favorites.length} artworks saved`,
      Icon: Heart,
      onClick: () => push('Favorites'),
    },
    {
      label: 'Order History',
      sub: `${orders.length} past & active orders`,
      Icon: Package,
      onClick: () => push('OrderHistory'),
    },
    {
      label: user?.sellerOnboarded ? 'Seller Dashboard' : 'Sell Your Art',
      sub: user?.sellerOnboarded ? 'Manage listings, sales & payouts' : 'Open an independent artist studio',
      Icon: Palette,
      highlight: true,
      onClick: () => push(user?.sellerOnboarded ? 'SellerDashboard' : 'SellArtIntro'),
    },
  ];

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Profile & Settings"
        subtitle={user?.email}
        showBack={false}
        rightSlot={
          <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        }
      />

      <div className="screen-scroll" style={{ padding: '16px 16px 28px', gap: '16px' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
            padding: '14px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <img
            src={user?.avatar || '/artworks/celadon-vessel.jpg'}
            alt={user?.name}
            style={{ width: '56px', height: '56px', borderRadius: '50%', objectFit: 'cover' }}
          />
          <div style={{ minWidth: 0 }}>
            <h2 className="serif-title" style={{ fontSize: '23px' }}>
              {user?.name}
            </h2>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {user?.sellerOnboarded ? 'Collector & Independent Artist' : 'Art Collector'} · {user?.location}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {rows.map(({ label, sub, Icon, highlight, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px',
                borderRadius: '14px',
                background: highlight ? 'var(--accent-soft)' : 'var(--bg-card)',
                border: `1px solid ${highlight ? 'var(--accent)' : 'var(--border-subtle)'}`,
                boxShadow: 'var(--shadow-card)',
                textAlign: 'left',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '10px',
                    background: 'var(--bg-elevated)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: highlight ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  <Icon size={17} />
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

        {/* Appearance Card */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <div style={{ fontSize: '14px', fontWeight: 600 }}>Appearance</div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              {theme === 'light' ? 'Clean Gallery Light' : 'Evening Gallery Dark'}
            </div>
          </div>
          <button className="pill active" onClick={toggleTheme}>
            Switch to {theme === 'light' ? 'Dark' : 'Light'}
          </button>
        </div>

        <button className="btn-secondary" onClick={signOut}>
          <LogOut size={15} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
