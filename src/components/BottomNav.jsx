import { Home, Search, Heart, User } from 'lucide-react';

const TABS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'explore', label: 'Explore', Icon: Search },
  { id: 'saved', label: 'Saved', Icon: Heart },
  { id: 'profile', label: 'Profile', Icon: User },
];

export function BottomNav({ activeTab, onSelectTab }) {
  return (
    <div className="bottom-nav-wrap">
      <nav className="bottom-nav" aria-label="Main navigation">
        {TABS.map(({ id, label, Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              className={`nav-item ${active ? 'active' : ''}`}
              onClick={() => onSelectTab(id)}
              aria-current={active ? 'page' : undefined}
            >
              <Icon
                size={20}
                strokeWidth={active ? 2.3 : 1.75}
                fill={active && id === 'saved' ? 'currentColor' : 'none'}
              />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
