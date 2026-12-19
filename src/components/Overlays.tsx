import { useEffect, useState } from 'react';
import { Heart, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  formatPrice,
  type CollectionFilter,
  type Product,
  type SandboxOrder,
} from '../data/products';
import { JacketImage } from './JacketImage';

interface SearchModalProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchModal({
  open,
  products,
  onClose,
  onSelectProduct,
}: SearchModalProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.faName.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q) ||
          p.id.toLowerCase().includes(q)
      )
    : products;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-20 p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="جستجو در کلکسیون"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-dark-outline-variant">
          <Search className="w-5 h-5 text-accent shrink-0" strokeWidth={1.75} />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو بر اساس نام، برند، رنگ یا کد محصول (مثلاً TOD'S یا مشکی)..."
            className="flex-1 bg-transparent text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن جستجو"
            className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
          >
            <X className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3 flex flex-col gap-2">
          {results.length === 0 ? (
            <p className="text-center py-10 text-sm text-dark-on-surface-variant">
              نتیجه‌ای برای «{query}» یافت نشد.
            </p>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelectProduct(p);
                  onClose();
                }}
                className="w-full flex items-center gap-4 p-3 rounded-lg hover:bg-dark-surface-container-high transition-colors text-right cursor-pointer"
              >
                <div className="w-14 h-16 rounded bg-light-surface-container overflow-hidden shrink-0">
                  <JacketImage
                    src={p.image}
                    alt={p.name}
                    colorHex={p.colorHex}
                    brand={p.brand}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-[11px] font-mono text-accent">
                    <span>{p.brand}</span>
                    <span>·</span>
                    <span>{p.id}</span>
                  </div>
                  <div className="font-display text-lg font-semibold text-dark-on-surface truncate">
                    {p.name}
                  </div>
                  <div className="font-body text-xs text-dark-on-surface-variant truncate">
                    {p.faName}
                  </div>
                </div>
                <span className="font-mono text-xs text-dark-primary tabular-nums shrink-0">
                  {formatPrice(p.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  wishlistIds: string[];
  onClose: () => void;
  onInspect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  wishlistIds,
  onClose,
  onInspect,
  onQuickAdd,
  onToggleWishlist,
}: WishlistDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="لیست علاقه‌مندی‌ها"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-dark-surface-container text-dark-on-surface border-r border-dark-outline-variant p-6 shadow-2xl flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between pb-4 border-b border-dark-outline-variant">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-accent fill-accent" strokeWidth={1.75} />
            <h2 className="font-headline text-base font-semibold">علاقه‌مندی‌های شما</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن علاقه‌مندی‌ها"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto flex flex-col gap-3">
          {saved.length === 0 ? (
            <p className="text-center py-12 text-sm text-dark-on-surface-variant leading-relaxed">
              هنوز کاپشنی به لیست علاقه‌مندی‌ها اضافه نشده است.
            </p>
          ) : (
            saved.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/60"
              >
                <button
                  type="button"
                  onClick={() => {
                    onInspect(p);
                    onClose();
                  }}
                  className="w-16 h-20 rounded bg-light-surface-container overflow-hidden shrink-0 cursor-pointer"
                >
                  <JacketImage
                    src={p.image}
                    alt={p.name}
                    colorHex={p.colorHex}
                    brand={p.brand}
                    className="w-full h-full object-contain p-1"
                  />
                </button>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <span className="font-display text-base font-semibold truncate">{p.name}</span>
                  <span className="font-mono text-xs text-accent tabular-nums">
                    {formatPrice(p.price)}
                  </span>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onQuickAdd(p);
                        onClose();
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-dark-primary text-dark-on-primary text-[11px] font-medium cursor-pointer"
                    >
                      <ShoppingBag className="w-3 h-3" strokeWidth={2} />
                      <span>افزودن به سبد</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(p)}
                      aria-label="حذف از علاقه‌مندی‌ها"
                      className="w-7 h-7 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:text-dark-error cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

interface AccountModalProps {
  open: boolean;
  orders: SandboxOrder[];
  onClose: () => void;
  onClearOrders: () => void;
}

export function AccountModal({
  open,
  orders,
  onClose,
  onClearOrders,
}: AccountModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const statusLabel: Record<SandboxOrder['status'], { text: string; className: string }> = {
    Successful: { text: 'موفق', className: 'text-success bg-success/15' },
    Pending: { text: 'در انتظار', className: 'text-warning bg-warning/15' },
    Failed: { text: 'ناموفق', className: 'text-dark-error bg-dark-error/15' },
    Cancelled: { text: 'لغو شده', className: 'text-dark-on-surface-variant bg-dark-surface-container-high' },
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-surface-dim/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="حساب کاربری و سفارش‌ها"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[85vh] rounded-xl bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="flex items-center justify-between px-6 py-4 border-b border-dark-outline-variant">
          <div>
            <h2 className="font-headline text-base font-semibold">حساب کاربری و سفارش‌ها</h2>
            <p className="font-body text-xs text-dark-on-surface-variant mt-0.5">
              تاریخچه سفارش‌های ثبت‌شده در حالت آزمایشی (Sandbox)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-3">
          {orders.length === 0 ? (
            <p className="text-center py-10 text-sm text-dark-on-surface-variant leading-relaxed">
              هنوز سفارشی ثبت نشده است. پس از افزودن کاپشن به سبد خرید و تست درگاه پرداخت آزمایشی، جزئیات اینجا نمایش داده می‌شود.
            </p>
          ) : (
            orders.map((order) => {
              const badge = statusLabel[order.status];
              return (
                <div
                  key={order.orderId}
                  className="p-4 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/60 flex flex-col gap-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-accent">{order.orderId}</span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium ${badge.className}`}>
                      {badge.text}
                    </span>
                  </div>
                  <div className="text-xs text-dark-on-surface-variant">
                    {order.items.map((i) => `${i.name} (${i.size} × ${i.qty})`).join(' · ')}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-dark-outline-variant/40 text-xs">
                    <span className="text-dark-on-surface-variant">{order.createdAt}</span>
                    <span className="font-mono font-semibold text-dark-primary tabular-nums">
                      {formatPrice(order.total)}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {orders.length > 0 && (
          <footer className="px-6 py-3 border-t border-dark-outline-variant flex justify-end">
            <button
              type="button"
              onClick={onClearOrders}
              className="font-label text-xs text-dark-on-surface-variant hover:text-dark-error transition-colors cursor-pointer"
            >
              پاک کردن تاریخچه سفارش‌ها
            </button>
          </footer>
        )}
      </div>
    </div>
  );
}

interface MobileNavDrawerProps {
  open: boolean;
  onClose: () => void;
  onFilterAndScroll: (filter: CollectionFilter) => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
}

export function MobileNavDrawer({
  open,
  onClose,
  onFilterAndScroll,
  onOpenWishlist,
  onOpenAccount,
}: MobileNavDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/75 backdrop-blur-xs lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="منوی موبایل"
      onClick={onClose}
    >
      <aside
        className="w-72 h-full bg-dark-surface text-dark-on-surface border-r border-dark-outline-variant p-6 shadow-2xl flex flex-col gap-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-dark-outline-variant">
          <span className="font-display text-2xl font-semibold tracking-wider">ATELIER VÉRA</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-dark-surface-container-high cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>

        <nav className="flex flex-col gap-4">
          <a
            href="#hero-showroom"
            onClick={onClose}
            className="font-headline text-base font-medium hover:text-accent"
          >
            خانه و رگال سه‌بعدی
          </a>
          <a
            href="#collection"
            onClick={() => {
              onFilterAndScroll('all');
              onClose();
            }}
            className="font-headline text-base font-medium hover:text-accent"
          >
            کلکسیون کاپشن‌ها
          </a>
          <button
            type="button"
            onClick={() => {
              onFilterAndScroll('men');
              onClose();
            }}
            className="text-right font-headline text-base font-medium hover:text-accent cursor-pointer"
          >
            کاپشن مردانه
          </button>
          <button
            type="button"
            onClick={() => {
              onFilterAndScroll('women');
              onClose();
            }}
            className="text-right font-headline text-base font-medium hover:text-accent cursor-pointer"
          >
            کاپشن زنانه
          </button>
          <a
            href="#featured"
            onClick={onClose}
            className="font-headline text-base font-medium hover:text-accent"
          >
            محصولات منتخب
          </a>
          <a
            href="#brand-experience"
            onClick={onClose}
            className="font-headline text-base font-medium hover:text-accent"
          >
            تجربه برند
          </a>
          <a
            href="#site-footer"
            onClick={onClose}
            className="font-headline text-base font-medium hover:text-accent"
          >
            تماس و پشتیبانی
          </a>
        </nav>

        <div className="pt-4 border-t border-dark-outline-variant flex flex-col gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenWishlist();
            }}
            className="w-full py-2.5 px-4 rounded-full border border-dark-outline-variant text-xs font-medium text-right hover:border-accent cursor-pointer"
          >
            علاقه‌مندی‌ها
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="w-full py-2.5 px-4 rounded-full border border-dark-outline-variant text-xs font-medium text-right hover:border-accent cursor-pointer"
          >
            حساب کاربری و سفارش‌ها
          </button>
        </div>
      </aside>
    </div>
  );
}
