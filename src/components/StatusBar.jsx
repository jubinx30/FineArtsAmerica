export function StatusBar({ light = false, overlay = false }) {
  return (
    <div className={`status-bar ${overlay ? 'overlay' : ''} ${light ? 'light-text' : ''}`}>
      <span>9:41</span>
      <div className="status-icons" aria-hidden="true">
        <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor">
          <rect x="0" y="7" width="2.5" height="4" rx="0.8" />
          <rect x="4" y="5" width="2.5" height="6" rx="0.8" />
          <rect x="8" y="2.5" width="2.5" height="8.5" rx="0.8" />
          <rect x="12" y="0" width="2.5" height="11" rx="0.8" />
        </svg>
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
          <path
            d="M1 3.5C4.5 0.5 9.5 0.5 13 3.5M3.2 6C5.4 4 8.6 4 10.8 6M5.5 8.5C6.3 7.8 7.7 7.8 8.5 8.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="7" cy="10" r="1" fill="currentColor" />
        </svg>
        <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
          <rect x="0.75" y="0.75" width="18" height="9.5" rx="2.5" stroke="currentColor" strokeWidth="1.2" />
          <rect x="2.5" y="2.5" width="14.5" height="6" rx="1.2" fill="currentColor" />
          <path d="M20 3.8V7.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
}
