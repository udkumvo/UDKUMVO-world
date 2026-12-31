import { useCallback, useEffect, useState } from 'react';
import { AccountView } from './components/AccountView';
import { CartDrawer } from './components/CartDrawer';
import { ComicsView } from './components/ComicsView';
import { CoursesView } from './components/CoursesView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import {
  CommissionModal,
  InfoModal,
  ProjectDetailModal,
  ShowreelModal,
} from './components/Modals';
import { ShopView } from './components/ShopView';
import { WorldDetailView } from './components/WorldDetailView';
import {
  CartItem,
  CommissionRequest,
  CourseItem,
  Currency,
  InfoModalKey,
  OrderRecord,
  PageRoute,
  PortfolioProject,
  ShopItem,
  ThemeMode,
} from './types';

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('udkumvo-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [currency, setCurrency] = useState<Currency>(() => {
    try {
      const saved = localStorage.getItem('udkumvo-currency');
      return saved === 'USD' ? 'USD' : 'BDT';
    } catch {
      return 'BDT';
    }
  });

  const [route, setRoute] = useState<PageRoute>({ view: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() => readJson<CartItem[]>('udkumvo-cart', []));
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readJson<OrderRecord[]>('udkumvo-orders', [])
  );
  const [commissions, setCommissions] = useState<CommissionRequest[]>(() =>
    readJson<CommissionRequest[]>('udkumvo-commissions', [])
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() =>
    readJson<string[]>('udkumvo-bookmarks', [])
  );
  const [enrolledCourseIds, setEnrolledCourseIds] = useState<string[]>(() =>
    readJson<string[]>('udkumvo-courses', [])
  );
  const [aiWaitlistEmail, setAiWaitlistEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem('udkumvo-ai-waitlist');
    } catch {
      return null;
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [showreelOpen, setShowreelOpen] = useState(false);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [commissionDiscipline, setCommissionDiscipline] = useState<
    'Graphics' | 'Studio' | '3D' | 'Art'
  >('Studio');
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [infoModalKey, setInfoModalKey] = useState<InfoModalKey | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2600);
    return () => window.clearTimeout(t);
  }, [toast]);

  // Sync theme to documentElement
  useEffect(() => {
    const html = document.documentElement;
    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
    try {
      localStorage.setItem('udkumvo-theme', theme);
    } catch {}
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-currency', currency);
    } catch {}
  }, [currency]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-cart', JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-orders', JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-commissions', JSON.stringify(commissions));
    } catch {}
  }, [commissions]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-bookmarks', JSON.stringify(bookmarkedIds));
    } catch {}
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('udkumvo-courses', JSON.stringify(enrolledCourseIds));
    } catch {}
  }, [enrolledCourseIds]);

  // Escape closes any active overlay
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowreelOpen(false);
        setCommissionOpen(false);
        setActiveProject(null);
        setInfoModalKey(null);
        setCartOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (nextRoute: PageRoute, scrollToId?: string) => {
    setRoute(nextRoute);
    window.setTimeout(() => {
      if (scrollToId && scrollToId !== 'top') {
        document.getElementById(scrollToId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 30);
  };

  const handleAddToCart = (item: ShopItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id);
      if (existing) {
        return prev.map((c) => (c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c));
      }
      return [
        ...prev,
        {
          id: item.id,
          title: item.title,
          category: item.category,
          format: item.format,
          priceBdt: item.priceBdt,
          priceUsd: item.priceUsd,
          quantity: 1,
          accentHex: item.accentHex,
          worldId: item.worldId,
        },
      ];
    });
    showToast(`Added "${item.title}" to cart`);
  };

  const handleAddCourseToCart = (course: CourseItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === course.id);
      if (existing) {
        showToast(`"${course.title}" is already in your cart`);
        return prev;
      }
      showToast(`Added course "${course.title}" to cart`);
      return [
        ...prev,
        {
          id: course.id,
          title: course.title,
          category: 'Courses',
          format: 'Digital',
          priceBdt: course.priceBdt,
          priceUsd: course.priceUsd,
          quantity: 1,
          accentHex: course.accentHex,
          worldId: course.worldId,
        },
      ];
    });
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  };

  const handleRemoveCartItem = (id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  };

  const handleCheckout = (region: string, bkashTrxId?: string): string => {
    const hasPhysical = cart.some((i) => i.format === 'Physical');
    const subtotalBdt = cart.reduce((sum, i) => sum + i.priceBdt * i.quantity, 0);
    const subtotalUsd = cart.reduce((sum, i) => sum + i.priceUsd * i.quantity, 0);
    const shippingBdt = hasPhysical
      ? region === 'Dhaka Metro'
        ? 120
        : region === 'Outside Dhaka (BD)'
        ? 200
        : 0
      : 0;
    const shippingUsd = hasPhysical
      ? region === 'Dhaka Metro'
        ? 1
        : region === 'Outside Dhaka (BD)'
        ? 2
        : 0
      : 0;

    const newOrder: OrderRecord = {
      id: `UDK-${String(Math.floor(1000 + Math.random() * 9000))}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      currency,
      subtotalBdt,
      subtotalUsd,
      shippingBdt,
      shippingUsd,
      items: cart,
      status: hasPhysical ? 'Confirmed' : 'Ready to Download',
      region,
      bkashTrxId,
    };

    const purchasedCourses = cart.filter((c) => c.category === 'Courses').map((c) => c.id);
    if (purchasedCourses.length > 0) {
      setEnrolledCourseIds((prev) => Array.from(new Set([...prev, ...purchasedCourses])));
    }

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    showToast(`Order ${newOrder.id} saved to Account`);
    return newOrder.id;
  };

  const handleOpenCommission = (defaultDiscipline: 'Graphics' | 'Studio' | '3D' | 'Art' = 'Studio') => {
    setCommissionDiscipline(defaultDiscipline);
    setCommissionOpen(true);
  };

  const handleSubmitCommission = (
    payload: Omit<CommissionRequest, 'id' | 'createdAt' | 'status'>
  ) => {
    const newReq: CommissionRequest = {
      ...payload,
      id: `COM-${String(Math.floor(100 + Math.random() * 900))}`,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      status: 'Submitted',
    };
    setCommissions((prev) => [newReq, ...prev]);
    showToast('Commission brief saved in Account');
  };

  const handleToggleBookmark = (projectId: string) => {
    setBookmarkedIds((prev) => {
      const exists = prev.includes(projectId);
      showToast(exists ? 'Removed from saved works' : 'Saved to Account');
      return exists ? prev.filter((id) => id !== projectId) : [...prev, projectId];
    });
  };

  const handleJoinWaitlist = (email: string) => {
    setAiWaitlistEmail(email);
    try {
      localStorage.setItem('udkumvo-ai-waitlist', email);
    } catch {}
    showToast('Added to UDKUMVO AI waitlist');
  };

  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface transition-colors duration-state-change">
      <Header
        route={route}
        theme={theme}
        currency={currency}
        cartCount={cartCount}
        onNavigate={handleNavigate}
        onSetTheme={setTheme}
        onSetCurrency={setCurrency}
        onOpenCart={() => setCartOpen(true)}
        onOpenCommission={() => handleOpenCommission('Studio')}
      />

      <main className="flex-1 flex flex-col">
        {route.view === 'home' && (
          <HomeView
            currency={currency}
            aiWaitlistEmail={aiWaitlistEmail}
            onNavigate={handleNavigate}
            onOpenShowreel={() => setShowreelOpen(true)}
            onOpenCommission={handleOpenCommission}
            onOpenProject={setActiveProject}
            onAddToCart={handleAddToCart}
            onJoinWaitlist={handleJoinWaitlist}
          />
        )}

        {route.view === 'world' && (
          <WorldDetailView
            worldId={route.worldId}
            currency={currency}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={handleToggleBookmark}
            onNavigate={handleNavigate}
            onOpenProject={setActiveProject}
            onAddToCart={handleAddToCart}
            onOpenShowreel={() => setShowreelOpen(true)}
            onOpenCommission={handleOpenCommission}
          />
        )}

        {route.view === 'shop' && (
          <ShopView
            currency={currency}
            cartItemIds={cart.map((c) => c.id)}
            onAddToCart={handleAddToCart}
          />
        )}

        {route.view === 'courses' && (
          <CoursesView
            currency={currency}
            enrolledCourseIds={enrolledCourseIds}
            onAddCourseToCart={handleAddCourseToCart}
          />
        )}

        {route.view === 'comics' && (
          <ComicsView currency={currency} onAddToCart={handleAddToCart} />
        )}

        {route.view === 'account' && (
          <AccountView
            currency={currency}
            orders={orders}
            commissions={commissions}
            bookmarkedIds={bookmarkedIds}
            aiWaitlistEmail={aiWaitlistEmail}
            onNavigate={handleNavigate}
            onOpenCommission={() => handleOpenCommission('Studio')}
            onOpenProject={setActiveProject}
          />
        )}
      </main>

      <Footer onOpenInfo={setInfoModalKey} />

      <CartDrawer
        open={cartOpen}
        items={cart}
        currency={currency}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveCartItem}
        onCheckout={handleCheckout}
      />

      <ShowreelModal open={showreelOpen} onClose={() => setShowreelOpen(false)} />

      <CommissionModal
        open={commissionOpen}
        currency={currency}
        defaultDiscipline={commissionDiscipline}
        onClose={() => setCommissionOpen(false)}
        onSubmit={handleSubmitCommission}
      />

      <ProjectDetailModal
        project={activeProject}
        isSaved={activeProject ? bookmarkedIds.includes(activeProject.id) : false}
        onToggleSave={handleToggleBookmark}
        onClose={() => setActiveProject(null)}
        onStartCommission={() => handleOpenCommission('Studio')}
      />

      <InfoModal infoKey={infoModalKey} onClose={() => setInfoModalKey(null)} />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-gutter-lg py-gutter-sm rounded-full bg-light-inverse-surface dark:bg-dark-inverse-surface text-light-inverse-on-surface dark:text-dark-inverse-on-surface font-mono text-label-sm border border-light-outline-variant/40 dark:border-dark-outline-variant/40 animate-modal-enter whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
