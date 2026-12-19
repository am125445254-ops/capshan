import { useCallback, useEffect, useState } from 'react';
import {
  PRODUCTS,
  type CartItem,
  type CollectionFilter,
  type FeaturedTab,
  type JacketSize,
  type PaymentStatus,
  type Product,
  type SandboxOrder,
} from './data/products';
import {
  AccountModal,
  BrandExperienceSection,
  CartDrawer,
  CollectionSection,
  FeaturedSection,
  Header,
  HeroRackShowroom,
  InspectionModal,
  MobileNavDrawer,
  NewsletterFooter,
  SearchModal,
  WishlistDrawer,
} from './components';
import { STORAGE_KEYS, readStorage, writeStorage } from './utils/storage';

export default function App() {
  const [activeFilter, setActiveFilter] = useState<CollectionFilter>('all');
  const [collectionView, setCollectionView] = useState<'grid' | 'rack'>('grid');
  const [activeFeaturedTab, setActiveFeaturedTab] = useState<FeaturedTab>('newest');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [])
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [orders, setOrders] = useState<SandboxOrder[]>(() =>
    readStorage<SandboxOrder[]>(STORAGE_KEYS.orders, [])
  );

  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.cart, cart);
  }, [cart]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.wishlist, wishlistIds);
  }, [wishlistIds]);

  useEffect(() => {
    writeStorage(STORAGE_KEYS.orders, orders);
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback((message: string) => {
    setToast(message);
  }, []);

  const handleFilterAndScroll = useCallback((filter: CollectionFilter) => {
    setActiveFilter(filter);
    document.getElementById('collection')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, size: JacketSize = 'M') => {
      setCart((prev) => {
        const existingIndex = prev.findIndex((i) => i.id === product.id && i.size === size);
        if (existingIndex >= 0) {
          return prev.map((item, idx) =>
            idx === existingIndex ? { ...item, qty: item.qty + 1 } : item
          );
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            faName: product.faName,
            brand: product.brand,
            price: product.price,
            image: product.image,
            colorName: product.colorName,
            colorHex: product.colorHex,
            size,
            qty: 1,
          },
        ];
      });
      setCartOpen(true);
      showToast(`${product.brand} (سایز ${size}) به سبد خرید اضافه شد.`);
    },
    [showToast]
  );

  const handleUpdateQty = useCallback((index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((item, idx) => (idx === index ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleRemoveCartItem = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, idx) => idx !== index));
  }, []);

  const handleToggleWishlist = useCallback(
    (product: Product) => {
      setWishlistIds((prev) => {
        const exists = prev.includes(product.id);
        showToast(
          exists
            ? `${product.brand} از علاقه‌مندی‌ها حذف شد.`
            : `${product.brand} به علاقه‌مندی‌ها اضافه شد.`
        );
        return exists ? prev.filter((id) => id !== product.id) : [...prev, product.id];
      });
    },
    [showToast]
  );

  const handleCompleteSandboxOrder = useCallback(
    (status: PaymentStatus, subtotal: number, discount: number, total: number) => {
      const orderId = `AV-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder: SandboxOrder = {
        orderId,
        createdAt: new Date().toLocaleDateString('fa-IR'),
        status,
        items: cart,
        subtotal,
        discount,
        total,
      };
      setOrders((prev) => [newOrder, ...prev].slice(0, 15));
      if (status === 'Successful') {
        setCart([]);
        showToast(`سفارش ${orderId} با موفقیت ثبت شد.`);
      }
      return orderId;
    },
    [cart, showToast]
  );

  const totalCartCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex flex-col">
      <Header
        cartCount={totalCartCount}
        wishlistCount={wishlistIds.length}
        onFilterAndScroll={handleFilterAndScroll}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onOpenMobileNav={() => setMobileNavOpen(true)}
      />

      <main className="flex-1">
        <HeroRackShowroom
          products={PRODUCTS}
          onInspectJacket={(p) => setInspectedProduct(p)}
        />

        <CollectionSection
          products={PRODUCTS}
          activeFilter={activeFilter}
          viewMode={collectionView}
          wishlistIds={wishlistIds}
          onFilterChange={setActiveFilter}
          onViewModeChange={setCollectionView}
          onInspectJacket={(p) => setInspectedProduct(p)}
          onQuickAdd={(p) => handleAddToCart(p, 'M')}
          onToggleWishlist={handleToggleWishlist}
        />

        <FeaturedSection
          products={PRODUCTS}
          activeTab={activeFeaturedTab}
          onTabChange={setActiveFeaturedTab}
          onInspectJacket={(p) => setInspectedProduct(p)}
        />

        <BrandExperienceSection />
      </main>

      <NewsletterFooter onShowToast={showToast} />

      {/* Interactive Modals & Drawers */}
      <InspectionModal
        product={inspectedProduct}
        isWishlisted={inspectedProduct ? wishlistIds.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onCompleteSandboxOrder={handleCompleteSandboxOrder}
      />

      <SearchModal
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setInspectedProduct(p)}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={PRODUCTS}
        wishlistIds={wishlistIds}
        onClose={() => setWishlistOpen(false)}
        onInspect={(p) => setInspectedProduct(p)}
        onQuickAdd={(p) => handleAddToCart(p, 'M')}
        onToggleWishlist={handleToggleWishlist}
      />

      <AccountModal
        open={accountOpen}
        orders={orders}
        onClose={() => setAccountOpen(false)}
        onClearOrders={() => {
          setOrders([]);
          showToast('تاریخچه سفارش‌های آزمایشی پاک شد.');
        }}
      />

      <MobileNavDrawer
        open={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
        onFilterAndScroll={handleFilterAndScroll}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      {/* Non-blocking Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-dark-surface-container text-dark-on-surface border border-accent/60 shadow-2xl font-label text-xs font-medium whitespace-nowrap"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
