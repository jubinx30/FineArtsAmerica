import { useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ArtworkCard } from '../components/ArtworkCard';
import { EXPLORE_FILTERS } from '../data/catalog';

export function ExploreScreen({
  artworks,
  savedIds,
  activeFilter,
  onChangeFilter,
  onToggleSave,
  onOpenArtwork,
}) {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showSortSheet, setShowSortSheet] = useState(false);

  const normalized = query.trim().toLowerCase();
  const filtered = artworks
    .filter((item) => {
      const matchesCategory =
        activeFilter === 'All' ||
        item.category === activeFilter ||
        item.tags.includes(activeFilter);

      const matchesQuery =
        !normalized ||
        item.title.toLowerCase().includes(normalized) ||
        item.artistName.toLowerCase().includes(normalized) ||
        item.category.toLowerCase().includes(normalized);

      return matchesCategory && matchesQuery;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="screen-scroll screen-enter" style={{ padding: '6px 18px 98px' }}>
      {/* Search Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <div
          style={{
            flex: 1,
            height: '44px',
            borderRadius: '999px',
            background: 'rgba(255, 250, 243, 0.8)',
            border: '1px solid rgba(51, 41, 34, 0.1)',
            display: 'flex',
            alignItems: 'center',
            padding: '0 14px',
            gap: '9px',
            boxShadow: '0 4px 12px rgba(43, 35, 29, 0.04)',
          }}
        >
          <Search size={16} color="var(--ink-muted)" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search art, artists, styles..."
            style={{
              flex: 1,
              border: 'none',
              background: 'transparent',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
              fontSize: '13px',
              color: 'var(--ink-primary)',
            }}
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              style={{
                border: 'none',
                background: 'transparent',
                color: 'var(--ink-muted)',
                padding: 0,
                cursor: 'pointer',
                display: 'inline-flex',
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <button
          type="button"
          className="icon-circle-btn"
          aria-label="Filter and sort"
          onClick={() => setShowSortSheet((v) => !v)}
          style={{
            width: '44px',
            height: '44px',
            background: showSortSheet ? 'var(--accent-espresso)' : 'rgba(255, 250, 243, 0.8)',
            color: showSortSheet ? '#faf6f0' : 'var(--ink-primary)',
          }}
        >
          <SlidersHorizontal size={17} strokeWidth={1.85} />
        </button>
      </div>

      {/* Optional Sort Drawer */}
      {showSortSheet && (
        <div
          style={{
            marginBottom: '12px',
            padding: '10px 12px',
            borderRadius: '16px',
            background: 'rgba(255, 250, 243, 0.9)',
            border: '1px solid rgba(51, 41, 34, 0.1)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '6px',
          }}
        >
          {[
            { id: 'featured', label: 'Curated' },
            { id: 'rating', label: 'Top Rated' },
            { id: 'price-asc', label: 'Price: Low to High' },
            { id: 'price-desc', label: 'Price: High to Low' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => {
                setSortBy(opt.id);
                setShowSortSheet(false);
              }}
              style={{
                border: 'none',
                borderRadius: '999px',
                padding: '6px 11px',
                fontSize: '11.5px',
                fontWeight: 600,
                cursor: 'pointer',
                background: sortBy === opt.id ? 'var(--accent-espresso)' : 'var(--bg-pill)',
                color: sortBy === opt.id ? '#faf6f0' : 'var(--ink-secondary)',
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {/* Filter Pills */}
      <div
        style={{
          display: 'flex',
          gap: '8px',
          overflowX: 'auto',
          paddingBottom: '14px',
          scrollbarWidth: 'none',
        }}
      >
        {EXPLORE_FILTERS.map((cat) => {
          const active = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeFilter(cat)}
              style={{
                border: active ? 'none' : '1px solid rgba(51, 41, 34, 0.08)',
                borderRadius: '999px',
                padding: '7px 14px',
                fontSize: '12.5px',
                fontWeight: 600,
                whiteSpace: 'nowrap',
                cursor: 'pointer',
                background: active ? 'var(--accent-espresso)' : 'rgba(255, 250, 243, 0.72)',
                color: active ? '#faf6f0' : 'var(--ink-secondary)',
                transition: 'all 0.16s ease',
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '48px 20px',
            color: 'var(--ink-muted)',
            fontSize: '14px',
          }}
        >
          No artworks match “{query}”. Try another style or artist.
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
          }}
        >
          {filtered.map((art) => (
            <ArtworkCard
              key={art.id}
              artwork={art}
              isSaved={savedIds.includes(art.id)}
              onToggleSave={onToggleSave}
              onOpen={onOpenArtwork}
              aspectRatio="1 / 1.04"
              showTopHeart={false}
              showBottomHeart
            />
          ))}
        </div>
      )}
    </div>
  );
}
