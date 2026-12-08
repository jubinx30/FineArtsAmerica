import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import initialArtworks from '../data/artworks.json';
import initialArtists from '../data/artists.json';
import categoriesData from '../data/categories.json';
import productsData from '../data/products.json';
import initialOrders from '../data/orders.json';
import { loadState, saveState } from '../utils/storage';

const MarketplaceContext = createContext(null);

const INITIAL_STACKS = {
  home: [{ screen: 'HomeFeed', params: {} }],
  browse: [{ screen: 'Categories', params: {} }],
  search: [{ screen: 'SearchResults', params: {} }],
  cart: [{ screen: 'Cart', params: {} }],
  account: [{ screen: 'AccountRoot', params: {} }],
};

const EMPTY_SELLER_DRAFT = {
  editingId: null,
  title: '',
  description: '',
  category: 'Wall Art',
  subcategory: 'Framed Prints',
  medium: 'Oil on Linen',
  subject: 'Landscapes',
  room: 'Living Room',
  style: 'Contemporary',
  orientation: 'Landscape',
  color: 'Gold',
  image: '/artworks/golden-tide.jpg',
  tags: ['fine art', 'gallery', 'contemporary'],
  selectedProducts: ['framed-print', 'canvas-print', 'art-print', 'tote-bag'],
  productPrices: {
    'framed-print': 195,
    'canvas-print': 165,
    'art-print': 95,
    'tote-bag': 38,
  },
};

export function MarketplaceProvider({ children }) {
  const [splashDone, setSplashDone] = useState(false);
  const [welcomeAuthDone, setWelcomeAuthDone] = useState(false);
  const [theme, setTheme] = useState(() => loadState('faa_theme', 'light'));
  const [activeTab, setActiveTab] = useState('home');
  const [stacks, setStacks] = useState(INITIAL_STACKS);

  const [artworks, setArtworks] = useState(() => {
    const saved = loadState('faa_v2_artworks', initialArtworks);
    return Array.isArray(saved) && saved.length > 0 ? saved : initialArtworks;
  });
  const [artists, setArtists] = useState(() => {
    const saved = loadState('faa_v2_artists', initialArtists);
    return Array.isArray(saved) && saved.length > 0 ? saved : initialArtists;
  });
  const [orders, setOrders] = useState(() => {
    const saved = loadState('faa_v2_orders', initialOrders);
    return Array.isArray(saved) ? saved : initialOrders;
  });
  const [favorites, setFavorites] = useState(() => loadState('faa_v2_favorites', ['art-1', 'art-3']));
  const [cart, setCart] = useState(() =>
    loadState('faa_v2_cart', [
      {
        id: 'cart-seed-1',
        artworkId: 'art-1',
        title: 'Monochrome Stallion',
        artistName: 'Elena Rostova',
        image: '/artworks/horse-hero.jpg',
        productId: 'framed-print',
        productName: 'Framed Print',
        sizeId: '18x24',
        sizeLabel: '18" × 24"',
        frameId: 'obsidian',
        frameLabel: 'Matte Black',
        matId: 'crisp-white',
        matLabel: 'Crisp White (2")',
        unitPrice: 248,
        quantity: 1,
      },
    ])
  );

  const [user, setUser] = useState(() => loadState('faa_v2_user', null));
  const [authModal, setAuthModal] = useState({ open: false, reason: '', onSuccess: null });
  const [promoCode, setPromoCode] = useState('');
  const [checkoutDraft, setCheckoutDraft] = useState({
    isGuest: false,
    shippingAddress: {
      fullName: 'Clara Kensington',
      email: 'clara@gallery.org',
      street: '412 Mercer St, Apt 4B',
      city: 'New York',
      state: 'NY',
      zip: '10013',
      country: 'United States',
    },
  });

  const [sellerDraft, setSellerDraft] = useState(EMPTY_SELLER_DRAFT);
  const [sellerPayouts, setSellerPayouts] = useState(() =>
    loadState('faa_v2_payouts', {
      availableBalance: 412.5,
      pendingBalance: 164.0,
      totalEarned: 2840.0,
      history: [
        { id: 'PAY-204', date: '2025-04-28', amount: 640.0, method: 'Bank Transfer ••4812', status: 'Paid' },
        { id: 'PAY-198', date: '2025-03-30', amount: 520.0, method: 'Bank Transfer ••4812', status: 'Paid' },
      ],
    })
  );

  useEffect(() => saveState('faa_theme', theme), [theme]);
  useEffect(() => saveState('faa_v2_artworks', artworks), [artworks]);
  useEffect(() => saveState('faa_v2_artists', artists), [artists]);
  useEffect(() => saveState('faa_v2_orders', orders), [orders]);
  useEffect(() => saveState('faa_v2_favorites', favorites), [favorites]);
  useEffect(() => saveState('faa_v2_cart', cart), [cart]);
  useEffect(() => saveState('faa_v2_user', user), [user]);
  useEffect(() => saveState('faa_v2_payouts', sellerPayouts), [sellerPayouts]);

  const isSignedIn = Boolean(user);

  const currentStack = stacks[activeTab];
  const currentRoute = currentStack[currentStack.length - 1];

  const push = (screen, params = {}, tab = activeTab) => {
    const targetTab = typeof tab === 'string' ? tab : activeTab;
    setStacks((prev) => {
      const stack = prev[targetTab] || prev[activeTab];
      return {
        ...prev,
        [targetTab]: [...stack, { screen, params }],
      };
    });
    if (targetTab !== activeTab) {
      setActiveTab(targetTab);
    }
  };

  const pop = (tab = activeTab) => {
    const targetTab = typeof tab === 'string' ? tab : activeTab;
    setStacks((prev) => {
      const stack = prev[targetTab];
      if (!stack || stack.length <= 1) return prev;
      return {
        ...prev,
        [targetTab]: stack.slice(0, -1),
      };
    });
  };

  const replace = (screen, params = {}, tab = activeTab) => {
    const targetTab = typeof tab === 'string' ? tab : activeTab;
    setStacks((prev) => {
      const stack = prev[targetTab];
      if (!stack || stack.length === 0) return prev;
      return {
        ...prev,
        [targetTab]: [...stack.slice(0, -1), { screen, params }],
      };
    });
  };

  const resetTab = (tab = activeTab) => {
    const targetTab = typeof tab === 'string' ? tab : activeTab;
    setStacks((prev) => ({
      ...prev,
      [targetTab]: INITIAL_STACKS[targetTab] || prev[targetTab],
    }));
  };

  const switchTab = (tab, screen = null, params = {}) => {
    if (tab === activeTab && !screen) {
      resetTab(tab);
      return;
    }
    if (screen) {
      setStacks((prev) => ({
        ...prev,
        [tab]: [...INITIAL_STACKS[tab], { screen, params }],
      }));
    }
    setActiveTab(tab);
  };

  const signIn = ({ name = 'Clara Kensington', email = 'clara@gallery.org', role = 'collector', sellerOnboarded = false }) => {
    const nextUser = {
      id: user?.id || 'user-1',
      name,
      email,
      role,
      location: user?.location || 'New York, NY',
      bio: user?.bio || 'Contemporary collector & visual arts patron.',
      avatar: user?.avatar || '/artworks/celadon-vessel.jpg',
      payoutMethod: user?.payoutMethod || 'Bank Transfer ••4812',
      sellerOnboarded: user?.sellerOnboarded || sellerOnboarded,
      artistId: user?.artistId || null,
    };
    setUser(nextUser);
    if (authModal.onSuccess) {
      const cb = authModal.onSuccess;
      setAuthModal({ open: false, reason: '', onSuccess: null });
      cb(nextUser);
    } else {
      setAuthModal({ open: false, reason: '', onSuccess: null });
    }
    return nextUser;
  };

  const signOut = () => {
    setUser(null);
    resetTab('account');
  };

  const updateProfile = (patch) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  const requireAuth = (reason, onSuccess) => {
    if (isSignedIn) {
      onSuccess(user);
      return true;
    }
    setAuthModal({ open: true, reason, onSuccess });
    return false;
  };

  const closeAuthModal = () => {
    setAuthModal({ open: false, reason: '', onSuccess: null });
  };

  const toggleFavorite = (artworkId) => {
    requireAuth('Sign in to save artworks to your Favorites.', () => {
      setFavorites((prev) =>
        prev.includes(artworkId) ? prev.filter((id) => id !== artworkId) : [artworkId, ...prev]
      );
    });
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find(
        (c) =>
          c.artworkId === item.artworkId &&
          c.productId === item.productId &&
          c.sizeId === item.sizeId &&
          c.frameId === item.frameId &&
          c.matId === item.matId
      );
      if (existing) {
        return prev.map((c) =>
          c.id === existing.id ? { ...c, quantity: c.quantity + (item.quantity || 1) } : c
        );
      }
      return [{ ...item, id: `cart-${Date.now()}`, quantity: item.quantity || 1 }, ...prev];
    });
  };

  const updateCartItem = (id, patch) => {
    setCart((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const removeCartItem = (id) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const cartTotals = useMemo(() => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const normalizedPromo = promoCode.trim().toUpperCase();
    const discount = normalizedPromo === 'GALLERY10' ? Math.round(subtotal * 0.1) : 0;
    const shipping = subtotal >= 200 || subtotal === 0 ? 0 : 14;
    const total = Math.max(0, subtotal - discount + shipping);
    const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    return { subtotal, discount, shipping, total, itemCount, promoApplied: discount > 0 };
  }, [cart, promoCode]);

  const placeOrder = () => {
    const newOrder = {
      id: `FAA-${Math.floor(85200 + Math.random() * 14000)}`,
      date: new Date().toISOString().slice(0, 10),
      status: 'Confirmed',
      trackingStep: 1,
      isGuest: !isSignedIn || checkoutDraft.isGuest,
      shippingAddress: checkoutDraft.shippingAddress,
      items: cart,
      subtotal: cartTotals.subtotal,
      discount: cartTotals.discount,
      shipping: cartTotals.shipping,
      total: cartTotals.total,
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setPromoCode('');
    return newOrder;
  };

  const startNewSellerDraft = () => {
    setSellerDraft(EMPTY_SELLER_DRAFT);
  };

  const loadArtworkIntoSellerDraft = (artwork) => {
    setSellerDraft({
      editingId: artwork.id,
      title: artwork.title,
      description: artwork.description,
      category: artwork.category,
      subcategory: artwork.subcategory,
      medium: artwork.medium,
      subject: artwork.subject,
      room: artwork.room,
      style: artwork.style,
      orientation: artwork.orientation,
      color: artwork.color,
      image: artwork.image,
      tags: artwork.tags || [],
      selectedProducts: artwork.availableProducts || ['framed-print', 'canvas-print', 'art-print'],
      productPrices: artwork.productPrices || { 'framed-print': artwork.basePrice },
    });
  };

  const publishSellerArtwork = () => {
    const activeArtistId = user?.artistId || 'artist-seller-1';
    const artistName = user?.name || 'Independent Artist';

    // Ensure seller artist exists in shared artists directory
    setArtists((prev) => {
      const exists = prev.some((a) => a.id === activeArtistId);
      if (exists) {
        return prev.map((a) =>
          a.id === activeArtistId
            ? {
                ...a,
                name: artistName,
                bio: user?.bio || a.bio,
                location: user?.location || a.location,
                avatar: user?.avatar || a.avatar,
              }
            : a
        );
      }
      return [
        {
          id: activeArtistId,
          name: artistName,
          handle: `@${artistName.toLowerCase().replace(/[^a-z0-9]/g, '')}`,
          location: user?.location || 'Portland, OR',
          specialty: sellerDraft.medium || 'Contemporary Fine Art',
          avatar: user?.avatar || sellerDraft.image,
          followers: '124',
          artworksCount: 1,
          bio: user?.bio || 'Independent artist publishing limited and open editions on Fine Art America.',
        },
        ...prev,
      ];
    });

    if (user && !user.artistId) {
      updateProfile({ artistId: activeArtistId, sellerOnboarded: true, role: 'artist' });
    } else if (user) {
      updateProfile({ sellerOnboarded: true, role: 'artist' });
    }

    const prices = Object.values(sellerDraft.productPrices).filter((p) => Number(p) > 0);
    const minPrice = prices.length ? Math.min(...prices) : 95;

    if (sellerDraft.editingId) {
      setArtworks((prev) =>
        prev.map((a) =>
          a.id === sellerDraft.editingId
            ? {
                ...a,
                title: sellerDraft.title || a.title,
                description: sellerDraft.description || a.description,
                category: sellerDraft.category,
                subcategory: sellerDraft.subcategory,
                medium: sellerDraft.medium,
                subject: sellerDraft.subject,
                room: sellerDraft.room,
                style: sellerDraft.style,
                orientation: sellerDraft.orientation,
                color: sellerDraft.color,
                image: sellerDraft.image,
                tags: sellerDraft.tags,
                availableProducts: sellerDraft.selectedProducts,
                productPrices: sellerDraft.productPrices,
                basePrice: minPrice,
                published: true,
              }
            : a
        )
      );
      return sellerDraft.editingId;
    }

    const newId = `art-seller-${Date.now()}`;
    const created = {
      id: newId,
      title: sellerDraft.title || 'Untitled Studio Study',
      artistId: activeArtistId,
      artistName,
      year: '2025',
      category: sellerDraft.category,
      subcategory: sellerDraft.subcategory,
      medium: sellerDraft.medium,
      subject: sellerDraft.subject,
      room: sellerDraft.room,
      style: sellerDraft.style,
      orientation: sellerDraft.orientation,
      color: sellerDraft.color,
      basePrice: minPrice,
      image: sellerDraft.image,
      frameStyle: 'walnut',
      featured: true,
      trending: true,
      collection: "Curator's Spotlight",
      description: sellerDraft.description || 'Original studio work published directly by the artist.',
      tags: sellerDraft.tags,
      availableProducts: sellerDraft.selectedProducts,
      productPrices: sellerDraft.productPrices,
      published: true,
      isSellerManaged: true,
    };

    setArtworks((prev) => [created, ...prev]);
    setSellerDraft(EMPTY_SELLER_DRAFT);
    return newId;
  };

  const toggleArtworkPublish = (artworkId) => {
    setArtworks((prev) =>
      prev.map((a) => (a.id === artworkId ? { ...a, published: a.published === false } : a))
    );
  };

  const requestPayout = () => {
    if (sellerPayouts.availableBalance <= 0) return;
    const amount = sellerPayouts.availableBalance;
    setSellerPayouts((prev) => ({
      ...prev,
      availableBalance: 0,
      history: [
        {
          id: `PAY-${Math.floor(210 + Math.random() * 90)}`,
          date: new Date().toISOString().slice(0, 10),
          amount,
          method: user?.payoutMethod || 'Bank Transfer ••4812',
          status: 'Processing',
        },
        ...prev.history,
      ],
    }));
  };

  const value = {
    splashDone,
    setSplashDone,
    welcomeAuthDone,
    setWelcomeAuthDone,
    theme,
    toggleTheme: () => setTheme((prev) => (prev === 'light' ? 'dark' : 'light')),
    activeTab,
    stacks,
    currentRoute,
    canGoBack: currentStack.length > 1,
    push,
    pop,
    replace,
    resetTab,
    switchTab,
    artworks,
    publishedArtworks: artworks.filter((a) => a.published !== false),
    artists,
    categories: categoriesData,
    products: productsData,
    orders,
    favorites,
    cart,
    cartTotals,
    promoCode,
    setPromoCode,
    checkoutDraft,
    setCheckoutDraft,
    user,
    isSignedIn,
    signIn,
    signOut,
    updateProfile,
    authModal,
    requireAuth,
    closeAuthModal,
    toggleFavorite,
    addToCart,
    updateCartItem,
    updateCartQty,
    removeCartItem,
    placeOrder,
    sellerDraft,
    setSellerDraft,
    startNewSellerDraft,
    loadArtworkIntoSellerDraft,
    publishSellerArtwork,
    toggleArtworkPublish,
    sellerPayouts,
    requestPayout,
  };

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used inside MarketplaceProvider');
  return ctx;
}
