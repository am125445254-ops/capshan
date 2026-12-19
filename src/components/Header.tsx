import { useEffect, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag, User } from 'lucide-react';
import type { CollectionFilter } from '../data/products';
import { formatFaNumber } from '../data/products';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onFilterAndScroll: (filter: CollectionFilter) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onOpenMobileNav: () => void;
}

export function Header({
  cartCount,
  wishlistCount,
  onFilterAndScroll,
  onOpenSearch,
  onOpenAccount,
  onOpenWishlist,
  onOpenCart,
  onOpenMobileNav,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      id="site-header"
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 border-b text-dark-on-surface ${
        scrolled
          ? 'bg-dark-surface/95 backdrop-blur-lg border-dark-outline-variant/60 shadow-lg'
          : 'bg-dark-surface/75 backdrop-blur-md border-dark-outline-variant/35'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-20 flex items-center justify-between gap-6">
        {/* Brand Zone */}
        <a
          href="#hero-showroom"
          className="flex items-center gap-2.5 group shrink-0 whitespace-nowrap"
          aria-label="ATELIER VÉRA خانه"
        >
          <span className="w-9 h-9 rounded-full border border-accent flex items-center justify-center text-accent font-display text-xl font-semibold transition-colors group-hover:bg-accent group-hover:text-dark-on-primary">
            V
          </span>
          <span className="flex flex-col">
            <span className="font-display text-2xl font-semibold tracking-wider leading-none text-dark-on-surface">
              ATELIER VÉRA
            </span>
            <span className="font-label text-[11px] text-dark-on-surface-variant leading-tight mt-0.5">
              خانه کاپشن سه‌بعدی
            </span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-6">
          <a
            href="#hero-showroom"
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            خانه
          </a>
          <a
            href="#collection"
            onClick={() => onFilterAndScroll('all')}
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            فروشگاه
          </a>
          <a
            href="#featured"
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            منتخب فصل
          </a>
          <button
            type="button"
            onClick={() => onFilterAndScroll('men')}
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            مردانه
          </button>
          <button
            type="button"
            onClick={() => onFilterAndScroll('women')}
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            زنانه
          </button>
          <a
            href="#brand-experience"
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            درباره ما
          </a>
          <a
            href="#site-footer"
            className="font-label text-sm font-medium text-dark-on-surface/90 hover:text-accent transition-colors whitespace-nowrap shrink-0"
          >
            تماس
          </a>
        </nav>

        {/* Global Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="جستجوی محصول"
            className="w-10 h-10 rounded-full flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label="حساب کاربری و سفارش‌ها"
            className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label="علاقه‌مندی‌ها"
            className="hidden sm:flex relative w-10 h-10 rounded-full items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <Heart
              className={`w-[18px] h-[18px] ${wishlistCount > 0 ? 'fill-accent text-accent' : ''}`}
              strokeWidth={1.75}
            />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -left-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-accent text-dark-on-primary font-label text-[10px] font-semibold flex items-center justify-center tabular-nums">
                {formatFaNumber(wishlistCount)}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label="سبد خرید"
            className="relative inline-flex items-center gap-2 px-3.5 sm:px-4 h-10 rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.85} />
            <span className="font-label text-xs font-medium hidden sm:inline">سبد خرید</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-[11px] font-semibold tabular-nums">
              {formatFaNumber(cartCount)}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="باز کردن منو"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </header>
  );
}
