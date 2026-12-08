import { useState, useCallback } from 'react';
import {
  ARTWORKS,
  ARTISTS,
  INITIAL_BAG_ITEMS,
  INITIAL_SAVED_IDS,
  INITIAL_ADDRESSES,
} from './data/catalog';
import { StatusBar } from './components/StatusBar';
import { BottomNav } from './components/BottomNav';
import { WelcomeScreen } from './screens/WelcomeScreen';
import { HomeScreen } from './screens/HomeScreen';
import { ExploreScreen } from './screens/ExploreScreen';
import { ArtworkDetailScreen } from './screens/ArtworkDetailScreen';
import { BagScreen } from './screens/BagScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { SavedScreen } from './screens/SavedScreen';
import { ArtistProfileScreen } from './screens/ArtistProfileScreen';
import { CollectionStoryScreen } from './screens/CollectionStoryScreen';

const QUICK_SCREENS = [
  { id: 'welcome', label: '1. Welcome' },
  { id: 'home', label: '2. Home' },
  { id: 'explore', label: '3. Explore' },
  { id: 'detail', label: '4. Artwork' },
  { id: 'bag', label: '5. Bag' },
  { id: 'checkout', label: '6. Checkout' },
  { id: 'saved', label: '7. Saved' },
  { id: 'profile', label: '8. Artist' },
  { id: 'story', label: '9. Story' },
];

export default function App() {
  const [history, setHistory] = useState([{ name: 'welcome' }]);
  const [exploreFilter, setExploreFilter] = useState('All');
  const [savedIds, setSavedIds] = useState(INITIAL_SAVED_IDS);
  const [followedArtistIds, setFollowedArtistIds] = useState(['claude-monet']);
  const [bagItems, setBagItems] = useState(INITIAL_BAG_ITEMS);
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [selectedAddressId, setSelectedAddressId] = useState(INITIAL_ADDRESSES[0].id);
  const [toast, setToast] = useState(null);

  const current = history[history.length - 1];

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2200);
  }, []);

  const navigate = useCallback((route) => {
    setHistory((prev) => [...prev, route]);
  }, []);

  const replaceTopTab = useCallback((tabName) => {
    if (tabName === 'profile') {
      setHistory([{ name: 'profile', artistId: 'sophia-patel' }]);
    } else {
      setHistory([{ name: tabName }]);
    }
  }, []);

  const goBack = useCallback(() => {
    setHistory((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'home' }]));
  }, []);

  const toggleSave = useCallback(
    (artworkId) => {
      setSavedIds((prev) => {
        const exists = prev.includes(artworkId);
        showToast(exists ? 'Removed from Saved Art' : 'Saved to your collection');
        return exists ? prev.filter((id) => id !== artworkId) : [...prev, artworkId];
      });
    },
    [showToast]
  );

  const toggleFollowArtist = useCallback(
    (artistId) => {
      setFollowedArtistIds((prev) => {
        const exists = prev.includes(artistId);
        const artistName = ARTISTS[artistId]?.name || 'Artist';
        showToast(exists ? `Unfollowed ${artistName}` : `Following ${artistName}`);
        return exists ? prev.filter((id) => id !== artistId) : [...prev, artistId];
      });
    },
    [showToast]
  );

  const addToBag = useCallback(
    (artworkId, medium, size, unitPrice) => {
      const key = `${artworkId}__${medium}__${size}`;
      setBagItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { key, artworkId, medium, size, unitPrice, quantity: 1 }];
      });
      showToast('Added to Shopping Bag');
    },
    [showToast]
  );

  const updateBagQty = useCallback((key, delta) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeBagItem = useCallback((key) => {
    setBagItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setBagItems([]);
    showToast('Shopping Bag cleared');
  }, [showToast]);

  const handleAddAddress = useCallback(
    (addr) => {
      setAddresses((prev) => [...prev, addr]);
      setSelectedAddressId(addr.id);
      showToast('Shipping address added');
    },
    [showToast]
  );

  const handleJumpScreen = (screenId) => {
    if (screenId === 'detail') {
      navigate({ name: 'detail', artworkId: 'water-lilies' });
    } else if (screenId === 'profile') {
      replaceTopTab('profile');
    } else if (screenId === 'bag' || screenId === 'checkout' || screenId === 'story') {
      navigate({ name: screenId });
    } else {
      replaceTopTab(screenId);
    }
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);
  const bagTotal = bagItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const hasBottomNav = ['home', 'explore', 'saved', 'profile'].includes(current.name);
  const hasTopOverlayStatus = ['welcome', 'detail', 'profile', 'story'].includes(current.name);

  const activeArtwork =
    ARTWORKS.find((a) => a.id === current.artworkId) || ARTWORKS[0];
  const activeArtist =
    ARTISTS[current.artistId] || ARTISTS['sophia-patel'];

  return (
    <div className="app-stage">
      {/* Desktop quick-jump bar for reviewing all 9 reference screens */}
      <div className="desktop-screen-bar" role="navigation" aria-label="Reference screens">
        {QUICK_SCREENS.map((scr) => {
          const isCurrent = current.name === scr.id;
          return (
            <button
              key={scr.id}
              type="button"
              className={`desktop-screen-chip ${isCurrent ? 'active' : ''}`}
              onClick={() => handleJumpScreen(scr.id)}
            >
              {scr.label}
            </button>
          );
        })}
      </div>

      {/* Mobile App Frame */}
      <main className="phone-frame">
        <div className="phone-screen">
          {!hasTopOverlayStatus && <StatusBar />}

          {toast && (
            <div className="toast-banner" role="status">
              <span>{toast}</span>
            </div>
          )}

          {current.name === 'welcome' && (
            <WelcomeScreen onGetStarted={() => replaceTopTab('home')} />
          )}

          {current.name === 'home' && (
            <HomeScreen
              artworks={ARTWORKS}
              savedIds={savedIds}
              bagCount={bagCount}
              onToggleSave={toggleSave}
              onOpenArtwork={(artworkId) => navigate({ name: 'detail', artworkId })}
              onOpenBag={() => navigate({ name: 'bag' })}
              onOpenExplore={(filter) => {
                setExploreFilter(filter || 'All');
                replaceTopTab('explore');
              }}
              onOpenCollectionStory={() => navigate({ name: 'story' })}
            />
          )}

          {current.name === 'explore' && (
            <ExploreScreen
              artworks={ARTWORKS}
              savedIds={savedIds}
              activeFilter={exploreFilter}
              onChangeFilter={setExploreFilter}
              onToggleSave={toggleSave}
              onOpenArtwork={(artworkId) => navigate({ name: 'detail', artworkId })}
            />
          )}

          {current.name === 'detail' && (
            <ArtworkDetailScreen
              artwork={activeArtwork}
              isSaved={savedIds.includes(activeArtwork.id)}
              onToggleSave={toggleSave}
              onBack={goBack}
              onOpenArtist={(artistId) => navigate({ name: 'profile', artistId })}
              onAddToBag={addToBag}
              onShare={(art) => showToast(`Link copied for "${art.title}"`)}
            />
          )}

          {current.name === 'bag' && (
            <BagScreen
              bagItems={bagItems}
              artworks={ARTWORKS}
              savedIds={savedIds}
              onBack={goBack}
              onClearBag={clearBag}
              onUpdateQty={updateBagQty}
              onRemoveItem={removeBagItem}
              onToggleSave={toggleSave}
              onOpenArtwork={(artworkId) => navigate({ name: 'detail', artworkId })}
              onCheckout={() => navigate({ name: 'checkout' })}
              onExplore={() => replaceTopTab('explore')}
            />
          )}

          {current.name === 'checkout' && (
            <CheckoutScreen
              total={bagTotal}
              itemCount={bagCount}
              addresses={addresses}
              selectedAddressId={selectedAddressId}
              onSelectAddress={setSelectedAddressId}
              onAddAddress={handleAddAddress}
              onBack={() => {
                if (bagItems.length === 0) {
                  replaceTopTab('home');
                } else {
                  goBack();
                }
              }}
              onOrderSuccess={() => setBagItems([])}
            />
          )}

          {current.name === 'saved' && (
            <SavedScreen
              artworks={ARTWORKS}
              artists={ARTISTS}
              savedIds={savedIds}
              followedArtistIds={followedArtistIds}
              bagCount={bagCount}
              onBack={goBack}
              onOpenBag={() => navigate({ name: 'bag' })}
              onToggleSave={toggleSave}
              onOpenArtwork={(artworkId) => navigate({ name: 'detail', artworkId })}
              onOpenArtist={(artistId) => navigate({ name: 'profile', artistId })}
            />
          )}

          {current.name === 'profile' && (
            <ArtistProfileScreen
              artist={activeArtist}
              artworks={ARTWORKS}
              savedIds={savedIds}
              isFollowed={followedArtistIds.includes(activeArtist.id)}
              onBack={goBack}
              onToggleFollow={toggleFollowArtist}
              onToggleSave={toggleSave}
              onOpenArtwork={(artworkId) => navigate({ name: 'detail', artworkId })}
              onShare={(artist) => showToast(`Profile link copied for ${artist.name}`)}
            />
          )}

          {current.name === 'story' && (
            <CollectionStoryScreen
              onBack={goBack}
              onExploreCollection={() => {
                setExploreFilter('Impressionism');
                replaceTopTab('explore');
              }}
            />
          )}

          {hasBottomNav && (
            <BottomNav activeTab={current.name} onSelectTab={replaceTopTab} />
          )}
        </div>
      </main>
    </div>
  );
}
