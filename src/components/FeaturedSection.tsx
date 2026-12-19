import {
  FEATURED_TABS,
  formatPrice,
  type FeaturedTab,
  type Product,
} from '../data/products';
import { JacketImage } from './JacketImage';

interface FeaturedSectionProps {
  products: Product[];
  activeTab: FeaturedTab;
  onTabChange: (tab: FeaturedTab) => void;
  onInspectJacket: (product: Product) => void;
}

export function FeaturedSection({
  products,
  activeTab,
  onTabChange,
  onInspectJacket,
}: FeaturedSectionProps) {
  const items = products.filter((p) => p.featured.includes(activeTab)).slice(0, 3);

  return (
    <section
      id="featured"
      className="py-16 lg:py-20 bg-light-surface-container text-light-on-surface"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <span className="font-mono text-xs sm:text-[13px] text-light-secondary uppercase tracking-[0.14em]">
              Atelier Selection
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-light-on-surface">
              محصولات منتخب فصل
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="تب‌های محصولات منتخب"
          >
            {FEATURED_TABS.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onTabChange(tab.id)}
                  className={`px-4 py-2 rounded-full font-label text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-high'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {items.map((p) => (
            <article
              key={p.id}
              className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 flex flex-col justify-between gap-4 shadow-sm hover:border-light-primary transition-colors"
            >
              <div
                onClick={() => onInspectJacket(p)}
                className="w-full h-64 rounded-md bg-light-surface-container overflow-hidden cursor-pointer group"
              >
                <JacketImage
                  src={p.image}
                  alt={p.name}
                  colorHex={p.colorHex}
                  brand={p.brand}
                  className="w-full h-full object-contain p-3 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              </div>

              <div className="flex flex-col gap-1">
                <span className="font-mono text-[11px] text-light-secondary tracking-wider">
                  {p.brand} · {p.colorName}
                </span>
                <h3 className="font-display text-xl font-semibold text-light-on-surface leading-snug">
                  {p.name}
                </h3>
                <p className="font-body text-sm text-light-on-surface-variant">{p.faName}</p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant">
                <span className="font-mono text-sm font-semibold text-light-primary tabular-nums">
                  {formatPrice(p.price)}
                </span>
                <button
                  type="button"
                  onClick={() => onInspectJacket(p)}
                  className="font-label text-xs font-medium text-light-secondary hover:text-light-primary underline underline-offset-4 cursor-pointer"
                >
                  بررسی سه‌بعدی
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
