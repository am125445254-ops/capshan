import { PRODUCTS } from '../data/products';

export function BrandExperienceSection() {
  const suedePiece = PRODUCTS.find((p) => p.id === 'AV-06') || PRODUCTS[0];
  const navyPiece = PRODUCTS.find((p) => p.id === 'AV-03') || PRODUCTS[1];

  return (
    <section
      id="brand-experience"
      className="py-16 lg:py-24 bg-dark-surface-container-low text-dark-on-surface overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-6">
          <span className="font-mono text-xs sm:text-[13px] text-accent uppercase tracking-[0.18em]">
            Craftsmanship &amp; Architecture
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-on-surface leading-[1.35] text-balance">
            از آتلیه فیزیکی تا فضای سه‌بعدی؛ هر دوخت، یک امضا
          </h2>
          <p className="font-body text-sm sm:text-base text-dark-on-surface-variant leading-relaxed max-w-prose">
            در ATELIER VÉRA، خرید کاپشن یک تجربه حسی و معماری است. پارچه‌های ضدآب ژاپنی، پر غاز طبیعی با قدرت عایق‌بندی بالا و پنل‌های جیر و ابریشم ایتالیایی پیش از خرید در فضای سه‌بعدی با نورپردازی استودیویی بررسی می‌شوند.
          </p>

          <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-dark-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-dark-primary tabular-nums leading-none">
                850+
              </span>
              <span className="font-label text-xs text-dark-on-surface-variant">
                قدرت عایق پر غاز
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-dark-primary tabular-nums leading-none">
                360°
              </span>
              <span className="font-label text-xs text-dark-on-surface-variant">
                بررسی تعاملی رگال
              </span>
            </div>
            <div className="flex flex-col gap-1">
              <span className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold text-dark-primary tabular-nums leading-none">
                100%
              </span>
              <span className="font-label text-xs text-dark-on-surface-variant">
                اصالت و بافت واقعی
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative rounded-xl overflow-hidden border border-dark-outline-variant shadow-2xl bg-gradient-to-br from-dark-primary-container via-dark-surface-container to-dark-surface-dim p-6 sm:p-8 min-h-[380px] lg:min-h-[460px] flex flex-col justify-between gap-6">
            {/* Subtle architectural studio grid background */}
            <div
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(200,164,135,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(200,164,135,0.12) 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />

            {/* Header monogram */}
            <div className="relative z-10 flex items-center justify-between text-xs">
              <span className="font-mono text-accent tracking-[0.16em] uppercase">
                Private Salon · Winter 2026
              </span>
              <span className="w-8 h-8 rounded-full border border-accent/70 flex items-center justify-center text-accent font-display text-base font-semibold">
                V
              </span>
            </div>

            {/* Paired local studio garments */}
            <div className="relative z-10 grid grid-cols-2 gap-4 items-end">
              <div className="rounded-lg overflow-hidden bg-light-surface-container border border-dark-outline-variant/60 shadow-xl p-2 transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                <img
                  src={navyPiece.image}
                  alt={navyPiece.name}
                  className="w-full h-52 sm:h-60 object-contain"
                />
              </div>
              <div className="rounded-lg overflow-hidden bg-light-surface-container border border-dark-outline-variant/60 shadow-xl p-2 transform translate-y-2 rotate-1 hover:rotate-0 transition-transform duration-300">
                <img
                  src={suedePiece.image}
                  alt={suedePiece.name}
                  className="w-full h-52 sm:h-60 object-contain"
                />
              </div>
            </div>

            {/* Bottom bar */}
            <div className="relative z-10 flex items-center justify-between gap-4 pt-4 border-t border-dark-outline-variant/50">
              <span className="font-label text-sm font-medium text-dark-on-surface">
                نمایشگاه خصوصی زمستان ۲۰۲۶
              </span>
              <a
                href="#hero-showroom"
                className="px-4 py-2 rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-xs font-semibold transition-colors whitespace-nowrap"
              >
                بازگشت به رگال
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
