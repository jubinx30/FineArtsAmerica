import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ArtworkCard } from '../../components/ArtworkCard';
import { useMarketplace } from '../../store/MarketplaceContext';

const SUBJECTS = ['All', 'Abstracts', 'Landscapes', 'Animals', 'Still Life'];
const ORIENTATIONS = ['All', 'Portrait', 'Landscape', 'Square'];

export function SearchResultsScreen() {
  const { publishedArtworks } = useMarketplace();
  const [query, setQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [subjectFilter, setSubjectFilter] = useState('All');
  const [orientationFilter, setOrientationFilter] = useState('All');
  const [maxPrice, setMaxPrice] = useState(300);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publishedArtworks.filter((art) => {
      if (subjectFilter !== 'All' && art.subject !== subjectFilter) return false;
      if (orientationFilter !== 'All' && art.orientation !== orientationFilter) return false;
      if (art.basePrice > maxPrice) return false;
      if (!q) return true;
      return (
        art.title.toLowerCase().includes(q) ||
        art.artistName.toLowerCase().includes(q) ||
        art.medium.toLowerCase().includes(q) ||
        art.subject.toLowerCase().includes(q) ||
        (art.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [publishedArtworks, query, subjectFilter, orientationFilter, maxPrice]);

  const activeFilterCount =
    (subjectFilter !== 'All' ? 1 : 0) +
    (orientationFilter !== 'All' ? 1 : 0) +
    (maxPrice < 300 ? 1 : 0);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title="Search Artworks"
        subtitle={`${results.length} results`}
        showBack={false}
        rightSlot={
          <button
            className="icon-btn"
            onClick={() => setShowFilters((s) => !s)}
            aria-label="Toggle filters"
            style={{ position: 'relative' }}
          >
            <SlidersHorizontal size={16} />
            {activeFilterCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: '-2px',
                  right: '-2px',
                  width: '15px',
                  height: '15px',
                  borderRadius: '50%',
                  background: 'var(--accent)',
                  color: '#fff',
                  fontSize: '9.5px',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>
        }
      />

      <div className="screen-scroll" style={{ padding: '12px 16px 28px', gap: '14px' }}>
        <div style={{ position: 'relative', flexShrink: 0 }}>
          <Search
            size={16}
            color="var(--text-muted)"
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }}
          />
          <input
            className="form-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, artist, medium, tags..."
            style={{ paddingLeft: '36px', paddingRight: query ? '34px' : '12px' }}
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="Clear search"
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            >
              <X size={15} />
            </button>
          )}
        </div>

        {showFilters && (
          <div
            style={{
              padding: '12px',
              borderRadius: '14px',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              flexShrink: 0,
            }}
          >
            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                Subject
              </div>
              <div className="pill-row">
                {SUBJECTS.map((sub) => (
                  <button
                    key={sub}
                    className={`pill ${subjectFilter === sub ? 'active' : ''}`}
                    onClick={() => setSubjectFilter(sub)}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '6px' }}>
                Orientation
              </div>
              <div className="pill-row">
                {ORIENTATIONS.map((ori) => (
                  <button
                    key={ori}
                    className={`pill ${orientationFilter === ori ? 'active' : ''}`}
                    onClick={() => setOrientationFilter(ori)}
                  >
                    {ori}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
                <span style={{ color: 'var(--text-muted)', fontWeight: 600 }}>Max Starting Price</span>
                <strong>${maxPrice}</strong>
              </div>
              <input
                type="range"
                min={50}
                max={300}
                step={10}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--accent)' }}
              />
            </div>
          </div>
        )}

        {results.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '42px 16px', color: 'var(--text-muted)' }}>
            <div className="serif-title" style={{ fontSize: '22px', color: 'var(--text-primary)' }}>
              No matching artworks
            </div>
            <p style={{ fontSize: '13px', marginTop: '6px' }}>
              Try clearing a filter or searching for &ldquo;oil&rdquo;, &ldquo;gold&rdquo;, or &ldquo;Elena&rdquo;.
            </p>
            <button
              className="btn-secondary"
              style={{ marginTop: '12px' }}
              onClick={() => {
                setQuery('');
                setSubjectFilter('All');
                setOrientationFilter('All');
                setMaxPrice(300);
              }}
            >
              Reset Search & Filters
            </button>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
            {results.map((art) => (
              <ArtworkCard key={art.id} artwork={art} compact />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
