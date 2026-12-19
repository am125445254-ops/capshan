import { useState } from 'react';
import { Check } from 'lucide-react';
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage';

interface NewsletterFooterProps {
  onShowToast: (msg: string) => void;
}

export function NewsletterFooter({ onShowToast }: NewsletterFooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    const existing = readStorage<string[]>(STORAGE_KEYS.newsletter, []);
    if (!existing.includes(cleaned)) {
      writeStorage(STORAGE_KEYS.newsletter, [...existing, cleaned]);
    }
    setSubscribed(true);
    setEmail('');
    onShowToast('عضویت شما در خبرنامه خصوصی با موفقیت ثبت شد.');
  };

  return (
    <>
      {/* Newsletter Section */}
      <section className="py-12 lg:py-20 bg-light-surface-container-high text-light-on-surface border-t border-light-outline-variant">
        <div className="max-w-3xl mx-auto px-4 text-center flex flex-col items-center gap-4">
          <span className="font-mono text-xs sm:text-[13px] text-light-secondary uppercase tracking-[0.16em]">
            Private Access
          </span>
          <h2 className="font-headline text-xl sm:text-2xl font-bold text-light-on-surface">
            عضویت در خبرنامه کلکسیون‌های محدود
          </h2>
          <p className="font-body text-sm text-light-on-surface-variant max-w-prose">
            پیش از عرضه عمومی، از ورود مدل‌های جدید سه‌بعدی و نسخه‌های محدود آگاه شوید.
          </p>

          <form
            onSubmit={handleSubmit}
            className="w-full max-w-md flex flex-col sm:flex-row items-stretch gap-2.5 mt-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (subscribed) setSubscribed(false);
              }}
              placeholder="ایمیل خود را وارد کنید..."
              aria-label="نشانی ایمیل"
              className="flex-1 px-5 py-3 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-body text-sm focus:border-light-primary focus:outline-none"
            />
            <button
              type="submit"
              className="px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              عضویت
            </button>
          </form>

          {subscribed && (
            <p className="inline-flex items-center gap-1.5 font-label text-xs font-medium text-success mt-1">
              <Check className="w-4 h-4" strokeWidth={2} />
              <span>عضویت شما با موفقیت ثبت شد.</span>
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer
        id="site-footer"
        className="bg-dark-surface text-dark-on-surface border-t border-dark-outline-variant/40 pt-12 pb-8"
      >
        <div className="max-w-7xl mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-dark-outline-variant/40">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-full border border-accent flex items-center justify-center text-accent font-display text-lg font-semibold">
                V
              </span>
              <span className="font-display text-2xl font-semibold tracking-wider">
                ATELIER VÉRA
              </span>
            </div>
            <p className="font-body text-sm text-dark-on-surface-variant leading-relaxed">
              فروشگاه اینترنتی سه‌بعدی پوشاک لوکس زمستانی؛ تلفیق طراحی مینیمال، نورپردازی استودیویی و بررسی واقعی محصولات.
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-sm font-semibold text-dark-on-surface mb-1">
              درباره و قوانین
            </h3>
            <a
              href="#brand-experience"
              className="font-body text-sm text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              درباره ما
            </a>
            <a
              href="#collection"
              className="font-body text-sm text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              قوانین خرید و بازگشت
            </a>
            <a
              href="#collection"
              className="font-body text-sm text-dark-on-surface-variant hover:text-accent transition-colors"
            >
              شرایط ارسال VIP
            </a>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-sm font-semibold text-dark-on-surface mb-1">
              پشتیبانی و ارتباط
            </h3>
            <span className="font-body text-sm text-dark-on-surface-variant">
              تماس: ۰۲۱-۸۸۴۴۱۲۹۰
            </span>
            <span className="font-body text-sm text-dark-on-surface-variant">
              پشتیبانی: concierge@ateliervera.ir
            </span>
            <span className="font-body text-sm text-dark-on-surface-variant">
              تهران، فرشته، بوتیک مرکزی ورا
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            <h3 className="font-headline text-sm font-semibold text-dark-on-surface mb-1">
              شبکه‌های اجتماعی
            </h3>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onShowToast('نشانی اینستاگرام: ateliervera.ir@')}
                className="px-4 py-1.5 rounded-full border border-dark-outline-variant text-xs font-medium hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                Instagram
              </button>
              <button
                type="button"
                onClick={() => onShowToast('کانال تلگرام: ateliervera@')}
                className="px-4 py-1.5 rounded-full border border-dark-outline-variant text-xs font-medium hover:border-accent hover:text-accent transition-colors cursor-pointer"
              >
                Telegram
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-dark-on-surface-variant text-xs">
          <span className="font-label">© ۲۰۲۶ ATELIER VÉRA — تمامی حقوق محفوظ است.</span>
          <span className="font-mono tracking-wider">WINTER 2026 SHOWROOM</span>
        </div>
      </footer>
    </>
  );
}
