import { Home, LayoutGrid, Search, ShoppingBag, User } from 'lucide-react';
import { useMarketplace } from '../store/MarketplaceContext';

const TABS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'browse', label: 'Browse', Icon: LayoutGrid },
  { id: 'search', label: 'Search', Icon: Search },
  { id: 'cart', label: 'Cart', Icon: ShoppingBag },
  { id: 'account', label: 'Account', Icon: User },
];

export function TabBar() {
  const { activeTab, switchTab, cartTotals } = useMarketplace();

  return (
    <nav className="tab-bar" aria-label="Main navigation">
      {TABS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            className={`tab-btn ${isActive ? 'active' : ''}`}
            onClick={() => switchTab(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={20} strokeWidth={isActive ? 2.2 : 1.7} />
            <span>{label}</span>
            {id === 'cart' && cartTotals.itemCount > 0 && (
              <span className="tab-badge">{cartTotals.itemCount}</span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
