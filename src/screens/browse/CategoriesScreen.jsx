import { useState } from 'react';
import { ChevronRight } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { useMarketplace } from '../../store/MarketplaceContext';

export function CategoriesScreen() {
  const { categories, push } = useMarketplace();
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title="Browse Categories" subtitle="Tap arrow to expand subcategories" showBack={false} />

      <div className="screen-scroll" style={{ padding: '14px 16px 28px', gap: '11px' }}>
        {categories.map((cat) => {
          const isOpen = expandedId === cat.id;
          const groups = cat.groups || [{ title: cat.name, items: cat.subcategories || [] }];

          return (
            <div
              key={cat.id}
              style={{
                borderRadius: '16px',
                background: 'var(--bg-card)',
                border: `1px solid ${isOpen ? 'var(--accent)' : 'var(--border-subtle)'}`,
                boxShadow: 'var(--shadow-card)',
                overflow: 'hidden',
                flexShrink: 0,
                transition: 'border-color 0.22s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  padding: '11px 12px',
                  gap: '10px',
                }}
              >
                {/* Dropdown arrow in front of each main category */}
                <button
                  className="icon-btn"
                  onClick={() => toggleExpand(cat.id)}
                  aria-expanded={isOpen}
                  aria-label={isOpen ? `Collapse ${cat.name}` : `Expand ${cat.name}`}
                  style={{
                    width: '32px',
                    height: '32px',
                    background: isOpen ? 'var(--accent-soft)' : 'var(--bg-elevated)',
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border-subtle)',
                    color: isOpen ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  <ChevronRight size={16} className={`accordion-chevron ${isOpen ? 'open' : ''}`} />
                </button>

                <button
                  onClick={() => push('ArtworkGrid', { title: cat.name, category: cat.name })}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '11px',
                    flex: 1,
                    minWidth: 0,
                    textAlign: 'left',
                  }}
                >
                  <img
                    src={cat.cover}
                    alt={cat.name}
                    style={{ width: '46px', height: '46px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }}
                  />
                  <div style={{ minWidth: 0 }}>
                    <div className="serif-title" style={{ fontSize: '20px' }}>
                      {cat.name}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '1px' }}>
                      {cat.subtitle}
                    </div>
                  </div>
                </button>
              </div>

              {/* Animated Subcategories Accordion */}
              <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
                <div className="accordion-inner">
                  <div
                    style={{
                      padding: '10px 14px 14px',
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '12px',
                    }}
                  >
                    {groups.map((grp) => (
                      <div key={grp.title} style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                        <div
                          style={{
                            fontSize: '10.5px',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--text-muted)',
                          }}
                        >
                          {grp.title}
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                          {grp.items.map((sub) => (
                            <button
                              key={sub}
                              className="pill"
                              style={{ padding: '6px 12px', fontSize: '12px' }}
                              onClick={() =>
                                push('ArtworkGrid', {
                                  title: sub,
                                  category: cat.name,
                                  subcategory: sub,
                                })
                              }
                            >
                              {sub}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
