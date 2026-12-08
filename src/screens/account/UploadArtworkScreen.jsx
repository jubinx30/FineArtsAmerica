import { useState } from 'react';
import { ArrowRight, Upload } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { FormField } from '../../components/FormField';
import { useMarketplace } from '../../store/MarketplaceContext';

const PRESET_IMAGES = [
  '/artworks/golden-tide.jpg',
  '/artworks/vesper-hills.jpg',
  '/artworks/amber-monolith.jpg',
  '/artworks/celadon-vessel.jpg',
  '/artworks/forgotten-bridge.jpg',
];

const MEDIUMS = ['Oil on Linen', 'Mixed Media', 'Acrylic', 'Photographs', 'Digital Art'];
const SUBJECTS = ['Landscapes', 'Abstracts', 'Animals', 'Still Life'];

export function UploadArtworkScreen() {
  const { sellerDraft, setSellerDraft, push } = useMarketplace();
  const [tagsText, setTagsText] = useState((sellerDraft.tags || []).join(', '));

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setSellerDraft((prev) => ({ ...prev, image: reader.result }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleNext = (e) => {
    e.preventDefault();
    const parsedTags = tagsText
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
    setSellerDraft((prev) => ({
      ...prev,
      title: prev.title.trim() || 'Solstice Horizon',
      description:
        prev.description.trim() ||
        'Original studio composition rendered with archival pigments and museum tonal balance.',
      tags: parsedTags.length ? parsedTags : ['fine art', 'studio'],
    }));
    push('ChooseSellerProducts');
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader
        title={sellerDraft.editingId ? 'Edit Artwork' : 'Upload Artwork'}
        subtitle="Step 1 of 4 · Artwork Details"
      />

      <form className="screen-scroll" onSubmit={handleNext} style={{ padding: '16px 18px 28px', gap: '14px' }}>
        <div
          className="artwork-frame walnut"
          style={{ width: '100%', aspectRatio: '4 / 3', borderRadius: '6px', flexShrink: 0 }}
        >
          <img src={sellerDraft.image} alt="Artwork preview" />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Select Studio Image
          </span>
          <label
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--accent)',
              cursor: 'pointer',
            }}
          >
            <Upload size={14} />
            Upload File
            <input type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
          </label>
        </div>

        <div className="pill-row">
          {PRESET_IMAGES.map((img) => {
            const active = sellerDraft.image === img;
            return (
              <button
                type="button"
                key={img}
                onClick={() => setSellerDraft((prev) => ({ ...prev, image: img }))}
                style={{
                  flexShrink: 0,
                  width: '56px',
                  height: '56px',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: `2px solid ${active ? 'var(--accent)' : 'transparent'}`,
                }}
              >
                <img src={img} alt="Preset" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </button>
            );
          })}
        </div>

        <FormField
          label="Artwork Title"
          value={sellerDraft.title}
          onChange={(val) => setSellerDraft((prev) => ({ ...prev, title: val }))}
          placeholder="e.g. Solstice Horizon"
          required
        />

        <FormField
          label="Description"
          value={sellerDraft.description}
          onChange={(val) => setSellerDraft((prev) => ({ ...prev, description: val }))}
          placeholder="Story, materials, and inspiration..."
          multiline
          rows={3}
        />

        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Medium
          </div>
          <div className="pill-row">
            {MEDIUMS.map((m) => (
              <button
                type="button"
                key={m}
                className={`pill ${sellerDraft.medium === m ? 'active' : ''}`}
                onClick={() => setSellerDraft((prev) => ({ ...prev, medium: m }))}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '6px' }}>
            Subject
          </div>
          <div className="pill-row">
            {SUBJECTS.map((s) => (
              <button
                type="button"
                key={s}
                className={`pill ${sellerDraft.subject === s ? 'active' : ''}`}
                onClick={() => setSellerDraft((prev) => ({ ...prev, subject: s }))}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <FormField
          label="Tags (comma separated)"
          value={tagsText}
          onChange={setTagsText}
          placeholder="landscape, oil, warm, minimalist"
        />

        <button type="submit" className="btn-primary">
          Next: Choose Products
          <ArrowRight size={16} />
        </button>
      </form>
    </div>
  );
}
