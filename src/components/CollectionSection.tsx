import { Box, Heart, LayoutGrid, ShoppingBag } from 'lucide-react';
import {
  COLLECTION_FILTERS,
  formatPrice,
  type CollectionFilter,
  type Product,
} from '../data/products';
import { JacketImage } from './JacketImage';

interface CollectionSectionProps {
  products: Product[];
  activeFilter: CollectionFilter;
  viewMode: 'grid' | 'rack';
  wishlistIds: string[];
  onFilterChange: (filter: CollectionFilter) => void;
  onViewModeChange: (mode: 'grid' | 'rack') => void;
  onInspectJacket: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function CollectionSection({
  products,
  activeFilter,
  viewMode,
  wishlistIds,
  onFilterChange,
  onViewModeChange,
  onInspectJacket,
  onQuickAdd,
  onToggleWishlist,
}: CollectionSectionProps) {
  const filteredProducts =
    activeFilter === 'all'
      ? products
      : products.filter((p) => p.categories.includes(activeFilter));

  return (
    <section id="collection" className="py-16 lg:py-20 bg-light-surface text-light-on-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        {/* Section Header + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs sm:text-[13px] text-light-secondary uppercase tracking-[0.14em]">
              Curated Archive · 06 Pieces
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-light-on-surface">
              کلکسیون تعاملی کاپشن‌ها
            </h2>
            <p className="font-body text-sm sm:text-base text-light-on-surface-variant max-w-prose">
              تمامی محصولات مستقیماً بر اساس نمونه‌های واقعی شما با حفظ دقیق فرم یقه، زیپ، دوخت و رنگ‌بندی اصلی ارائه شده‌اند.
            </p>
          </div>

          {/* Grid vs Rack View Toggle */}
          <div className="inline-flex items-center p-1 rounded-full bg-light-surface-container border border-light-outline-variant self-start shrink-0">
            <button
              type="button"
              onClick={() => onViewModeChange('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <LayoutGrid className="w-4 h-4" strokeWidth={1.75} />
              <span>نمای گرید</span>
            </button>
            <button
              type="button"
              onClick={() => onViewModeChange('rack')}
              aria-pressed={viewMode === 'rack'}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                viewMode === 'rack'
                  ? 'bg-light-primary text-light-on-primary'
                  : 'text-light-on-surface hover:bg-light-surface-container-high'
              }`}
            >
              <Box className="w-4 h-4" strokeWidth={1.75} />
              <span>نمای رگال</span>
            </button>
          </div>
        </div>

        {/* 8 Category Filter Buttons */}
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="فیلتر دسته‌بندی کاپشن‌ها"
        >
          {COLLECTION_FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => onFilterChange(filter.id)}
                className={`inline-flex items-center px-4 py-2 rounded-full font-label text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'border border-light-outline-variant bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container-high'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Optional subtle hanger rail in Rack view */}
        {viewMode === 'rack' && filteredProducts.length > 0 && (
          <div className="w-full h-1.5 rounded-full bg-gradient-to-r from-light-outline-variant via-accent to-light-outline-variant -mb-4" />
        )}

        {/* Collection Container */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center rounded-lg border border-light-outline-variant bg-light-surface-container-low flex flex-col items-center gap-3">
            <p className="font-body text-sm text-light-on-surface-variant">
              در این دسته‌بندی کاپشنی یافت نشد.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('all')}
              className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-xs font-medium cursor-pointer"
            >
              نمایش همه کاپشن‌ها
            </button>
          </div>
        ) : (
          <div
            className={
              viewMode === 'rack'
                ? 'rack-scroll flex items-stretch gap-6 overflow-x-auto pb-4 snap-x snap-mandatory'
                : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch'
            }
          >
            {filteredProducts.map((p) => {
              const isWishlisted = wishlistIds.includes(p.id);
              return (
                <article
                  key={p.id}
                  className={`${
                    viewMode === 'rack' ? 'w-[300px] sm:w-[320px] shrink-0 snap-center' : ''
                  } rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-4 shadow-sm hover:border-light-primary transition-all duration-200 hover:-translate-y-0.5`}
                >
                  <div className="flex flex-col gap-4">
                    {/* Product Media Stage */}
                    <div
                      onClick={() => onInspectJacket(p)}
                      className="relative w-full h-72 rounded-md bg-light-surface-container overflow-hidden group cursor-pointer"
                    >
                      <JacketImage
                        src={p.image}
                        alt={p.name}
                        colorHex={p.colorHex}
                        brand={p.brand}
                        className="w-full h-full object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                      />

                      <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-dark-surface/85 text-dark-on-surface font-mono text-[11px] tracking-wider">
                        {p.id}
                      </span>

                      <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                        {p.originalPrice && (
                          <span className="px-2.5 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-[11px] font-medium">
                            تخفیف
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(p);
                          }}
                          aria-label={
                            isWishlisted ? `حذف ${p.name} از علاقه‌مندی‌ها` : `افزودن ${p.name} به علاقه‌مندی‌ها`
                          }
                          className={`w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                            isWishlisted
                              ? 'bg-light-primary border-light-primary text-accent'
                              : 'bg-light-surface-container-lowest/90 border-light-outline-variant text-light-on-surface hover:border-light-primary'
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${isWishlisted ? 'fill-accent text-accent' : ''}`}
                            strokeWidth={1.75}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium text-light-secondary tracking-wider">
                          {p.brand}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-label text-[11px] text-light-on-surface-variant">
                          <span
                            className="w-3 h-3 rounded-full border border-light-outline shrink-0"
                            style={{ backgroundColor: p.colorHex }}
                          />
                          {p.colorName}
                        </span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-light-on-surface leading-snug">
                        {p.name}
                      </h3>
                      <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                        {p.faName}
                      </p>
                    </div>
                  </div>

                  {/* Price & Actions */}
                  <div className="flex flex-col gap-3 pt-3 border-t border-light-outline-variant">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-mono text-base font-semibold text-light-primary tabular-nums">
                        {formatPrice(p.price)}
                      </span>
                      {p.originalPrice && (
                        <span className="font-mono text-xs text-light-on-surface-variant line-through tabular-nums">
                          {formatPrice(p.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onInspectJacket(p)}
                        className="flex-1 h-10 px-4 rounded-full border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-xs font-medium transition-colors whitespace-nowrap cursor-pointer"
                      >
                        جداسازی از رگال
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(p)}
                        aria-label={`افزودن سریع ${p.name} به سبد خرید`}
                        className="w-10 h-10 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-[17px] h-[17px]" strokeWidth={1.85} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
