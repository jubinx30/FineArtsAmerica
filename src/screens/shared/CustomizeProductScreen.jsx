import { useState } from 'react';
import { Camera, Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { ScreenHeader } from '../../components/ScreenHeader';
import { ProductOptionPicker } from '../../components/ProductOptionPicker';
import { ARRoomModal } from '../../components/ARRoomModal';
import { useMarketplace } from '../../store/MarketplaceContext';
import { formatCurrency } from '../../utils/storage';

export function CustomizeProductScreen({ params }) {
  const { publishedArtworks, products, cart, addToCart, updateCartItem, switchTab, pop } = useMarketplace();

  const editingItem = params.editingCartItemId
    ? cart.find((c) => c.id === params.editingCartItemId)
    : null;

  const artwork =
    publishedArtworks.find((a) => a.id === (editingItem?.artworkId || params.artworkId)) ||
    publishedArtworks[0];
  const product =
    products.find((p) => p.id === (editingItem?.productId || params.productId)) || products[0];

  const [sizeId, setSizeId] = useState(editingItem?.sizeId || product.sizes?.[0]?.id || 'default');
  const [frameId, setFrameId] = useState(editingItem?.frameId || product.frames?.[0]?.id || 'unframed');
  const [matId, setMatId] = useState(editingItem?.matId || product.mats?.[0]?.id || 'none');
  const [quantity, setQuantity] = useState(editingItem?.quantity || 1);
  const [addedBanner, setAddedBanner] = useState(false);
  const [arOpen, setArOpen] = useState(false);

  const selectedSize = product.sizes?.find((s) => s.id === sizeId) || product.sizes?.[0];
  const selectedFrame = product.frames?.find((f) => f.id === frameId) || product.frames?.[0];
  const selectedMat = product.mats?.find((m) => m.id === matId) || product.mats?.[0];

  const basePrice = artwork?.productPrices?.[product.id] ?? product.basePrice;
  const unitPrice = Math.max(
    10,
    basePrice +
      (selectedSize?.priceDelta || 0) +
      (selectedFrame?.priceDelta || 0) +
      (selectedMat?.priceDelta || 0)
  );

  const visualFrameClass =
    selectedFrame?.id === 'gold' || selectedFrame?.id === 'walnut' || selectedFrame?.id === 'obsidian'
      ? selectedFrame.id
      : 'unframed';

  const hasMatPadding = selectedMat && selectedMat.id !== 'none';
  const matBg =
    selectedMat?.id === 'charcoal'
      ? '#262523'
      : selectedMat?.id === 'warm-ivory'
        ? '#f5f0e6'
        : '#ffffff';

  const handleSave = () => {
    const payload = {
      artworkId: artwork.id,
      title: artwork.title,
      artistName: artwork.artistName,
      image: artwork.image,
      productId: product.id,
      productName: product.name,
      sizeId: selectedSize?.id || 'standard',
      sizeLabel: selectedSize?.label || 'Standard',
      frameId: selectedFrame?.id || 'unframed',
      frameLabel: selectedFrame?.label || 'Standard',
      matId: selectedMat?.id || 'none',
      matLabel: selectedMat?.label || 'None',
      unitPrice,
      quantity,
    };

    if (editingItem) {
      updateCartItem(editingItem.id, payload);
      pop();
      return;
    }

    addToCart(payload);
    setAddedBanner(true);
  };

  return (
    <div className="screen-enter" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
      <ScreenHeader title={`Customize ${product.name}`} subtitle={artwork.title} />

      <div className="screen-scroll" style={{ padding: '16px 18px 28px', gap: '18px' }}>
        {/* Live Framed/Mat Preview */}
        <div
          style={{
            padding: '18px',
            borderRadius: '16px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            className={`artwork-frame ${visualFrameClass}`}
            style={{
              width: '82%',
              aspectRatio: '4 / 3.3',
              borderRadius: '3px',
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: hasMatPadding ? '12px' : '0',
                background: hasMatPadding ? matBg : 'transparent',
                transition: 'padding 0.2s ease, background-color 0.2s ease',
              }}
            >
              <img src={artwork.image} alt={artwork.title} />
            </div>
          </div>
        </div>

        <button className="btn-secondary" onClick={() => setArOpen(true)}>
          <Camera size={15} />
          Preview in Room (AR)
        </button>

        <ProductOptionPicker
          label="Size"
          options={product.sizes}
          selectedId={selectedSize?.id}
          onSelect={setSizeId}
        />

        <ProductOptionPicker
          label="Frame / Finish"
          options={product.frames}
          selectedId={selectedFrame?.id}
          onSelect={setFrameId}
          showSwatch
        />

        <ProductOptionPicker
          label="Mat / Edge"
          options={product.mats}
          selectedId={selectedMat?.id}
          onSelect={setMatId}
        />

        {/* Quantity & Live Total */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '12px 14px',
            borderRadius: '14px',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-subtle)',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Total Price</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {formatCurrency(unitPrice * quantity)}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              className="icon-btn"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              aria-label="Decrease quantity"
            >
              <Minus size={15} />
            </button>
            <span style={{ fontSize: '15px', fontWeight: 600, minWidth: '18px', textAlign: 'center' }}>
              {quantity}
            </span>
            <button
              className="icon-btn"
              onClick={() => setQuantity((q) => q + 1)}
              aria-label="Increase quantity"
            >
              <Plus size={15} />
            </button>
          </div>
        </div>

        {addedBanner ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px',
                borderRadius: '12px',
                background: 'var(--success-soft)',
                color: 'var(--success)',
                fontSize: '13.5px',
                fontWeight: 600,
              }}
            >
              <Check size={16} />
              Added {artwork.title} ({product.name}) to cart
            </div>
            <button className="btn-primary" onClick={() => switchTab('cart')}>
              <ShoppingBag size={16} />
              View Cart & Checkout
            </button>
            <button className="btn-secondary" onClick={() => setAddedBanner(false)}>
              Customize Another Option
            </button>
          </div>
        ) : (
          <button className="btn-primary" onClick={handleSave}>
            <ShoppingBag size={16} />
            {editingItem ? 'Save Changes' : `Add to Cart · ${formatCurrency(unitPrice * quantity)}`}
          </button>
        )}
      </div>

      <ARRoomModal
        open={arOpen}
        onClose={() => setArOpen(false)}
        artwork={artwork}
        initialFrame={visualFrameClass}
        initialMat={selectedMat?.id || 'none'}
        onChooseProduct={() => setArOpen(false)}
      />
    </div>
  );
}
