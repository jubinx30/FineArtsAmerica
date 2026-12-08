import { useMemo, useState } from 'react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ArtworkCard } from '../../components/ArtworkCard';
import { useMarketplace } from '../../store/MarketplaceContext';

const SORT_OPTIONS = [
  { id: 'featured', label: 'Curated' },
  { id: 'price-asc', label: 'Price: Low-High' },
  { id: 'price-desc', label: 'Price: High-Low' },
];

export function ArtworkGridScreen({ params }) {
  const { publishedArtworks } = useMarketplace();
  const [sortBy, setSortBy] = useState('featured');

  const filtered = useMemo(() => {
    let list = publishedArtworks;

    if (params.collection) {
      list = list.filter((a) => a.collection === params.collection);
    } else if (params.subcategory) {
      const subLower = params.subcategory.toLowerCase();
      const matched = list.filter(
        (a) =>
          a.subcategory?.toLowerCase() === subLower ||
          a.subject?.toLowerCase() === subLower ||
          a.collection?.toLowerCase() === subLower ||
          a.tags?.some((t) => t.toLowerCase().includes(subLower))
      );
      list = matched.length > 0 ? matched : list;
    } else if (params.category && params.category !== 'Subjects' && params.category !== 'Collections') {
      const catLower = params.category.toLowerCase();
      const matched = list.filter(
        (a) =>
          a.category?.toLowerCase() === catLower ||
          (catLower.includes('lifestyle') && a.availableProducts?.some((p) => ['tote-bag', 'beach-towel', 'iphone-case'].includes(p))) ||
          (catLower.includes('stationery') && a.availableProducts?.some((p) => ['greeting-card', 'spiral-notebook', 'tshirt'].includes(p)))
      );
      list = matched.length > 0 ? matched : list;
    }

    const copy = [...list];
    if (sortBy === 'price-asc') copy.sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') copy.sort((a, b) => b.basePrice - a.basePrice);
    return copy;
  }, [publishedArtworks, params, sortBy]);

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title={params.title || 'Gallery'}
        subtitle={`${filtered.length} ${filtered.length === 1 ? 'work' : 'works'}`}
      />

      <div className="screen-scroll" style={{ padding: '12px 16px 28px', gap: '14px' }}>
        <div className="pill-row">
          {SORT_OPTIONS.map((opt) => (
            <button
              key={opt.id}
              className={`pill ${sortBy === opt.id ? 'active' : ''}`}
              onClick={() => setSortBy(opt.id)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
          {filtered.map((artwork) => (
            <ArtworkCard key={artwork.id} artwork={artwork} compact />
          ))}
        </div>
      </div>
    </div>
  );
}
