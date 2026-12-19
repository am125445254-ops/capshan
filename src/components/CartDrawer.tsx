import { useEffect, useState } from 'react';
import { Minus, Plus, Trash2, X } from 'lucide-react';
import {
  formatFaNumber,
  formatPrice,
  type CartItem,
  type PaymentStatus,
} from '../data/products';
import { JacketImage } from './JacketImage';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCompleteSandboxOrder: (
    status: PaymentStatus,
    subtotal: number,
    discount: number,
    total: number
  ) => string;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onCompleteSandboxOrder,
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [couponFeedback, setCouponFeedback] = useState<{
    text: string;
    valid: boolean;
  } | null>(null);
  const [paymentMessage, setPaymentMessage] = useState<{
    text: string;
    status: PaymentStatus;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discountAmount = subtotal * discountRate;
  const total = subtotal - discountAmount;

  const handleApplyCoupon = () => {
    const cleaned = couponCode.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === 'VERA10') {
      setDiscountRate(0.1);
      setCouponFeedback({ text: 'کد تخفیف ۱۰٪ (VERA10) با موفقیت اعمال شد.', valid: true });
    } else {
      setDiscountRate(0);
      setCouponFeedback({ text: 'کد تخفیف معتبر نیست. کد آزمایشی: VERA10', valid: false });
    }
  };

  const handleRemoveCoupon = () => {
    setDiscountRate(0);
    setCouponCode('');
    setCouponFeedback(null);
  };

  const handlePayment = (status: PaymentStatus) => {
    if (items.length === 0) {
      setPaymentMessage({
        text: 'سبد خرید خالی است. ابتدا یک کاپشن به سبد اضافه کنید.',
        status: 'Failed',
      });
      return;
    }

    const orderId = onCompleteSandboxOrder(status, subtotal, discountAmount, total);

    const labels: Record<PaymentStatus, string> = {
      Successful: `سفارش ${orderId} با موفقیت ثبت شد (Successful). جزئیات در حساب کاربری ذخیره شد.`,
      Pending: `وضعیت سفارش ${orderId}: در انتظار تایید (Pending).`,
      Failed: `پرداخت سفارش ${orderId} ناموفق بود (Failed) — لطفاً مجدداً تلاش کنید.`,
      Cancelled: `پرداخت سفارش ${orderId} توسط کاربر لغو شد (Cancelled).`,
    };
    setPaymentMessage({ text: labels[status], status });

    if (status === 'Successful') {
      setDiscountRate(0);
      setCouponCode('');
      setCouponFeedback(null);
    }
  };

  const statusTone: Record<PaymentStatus, string> = {
    Successful: 'text-success bg-success/10 border-success/30',
    Pending: 'text-warning bg-warning/10 border-warning/30',
    Failed: 'text-light-error bg-light-error/10 border-light-error/30',
    Cancelled: 'text-light-on-surface-variant bg-light-surface-container border-light-outline-variant',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-dark-surface-dim/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-md h-full bg-light-surface-container-lowest text-light-on-surface border-r border-light-outline-variant p-6 shadow-2xl flex flex-col justify-between gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <header className="flex items-center justify-between pb-4 border-b border-light-outline-variant">
          <div className="flex items-center gap-2">
            <h2 id="cart-drawer-title" className="font-headline text-base font-semibold">
              سبد خرید شما
            </h2>
            <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">
              ({formatFaNumber(items.reduce((s, i) => s + i.qty, 0))} کالا)
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن سبد خرید"
            className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" strokeWidth={1.75} />
          </button>
        </header>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-3 py-1">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 gap-3">
              <p className="font-body text-sm text-light-on-surface-variant leading-relaxed">
                سبد خرید شما در حال حاضر خالی است. از رگال سه‌بعدی کاپشن دلخواه را انتخاب کنید.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-full border border-light-primary text-light-primary hover:bg-light-primary hover:text-light-on-primary font-label text-xs font-medium transition-colors cursor-pointer"
              >
                مشاهده کلکسیون
              </button>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="flex items-center gap-3 p-3 rounded-lg border border-light-outline-variant bg-light-surface"
              >
                <div className="w-16 h-20 rounded bg-light-surface-container overflow-hidden shrink-0">
                  <JacketImage
                    src={item.image}
                    alt={item.name}
                    colorHex={item.colorHex}
                    brand={item.brand}
                    className="w-full h-full object-contain p-1"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display text-base font-semibold text-light-on-surface truncate">
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(idx)}
                      aria-label={`حذف ${item.name}`}
                      className="text-light-on-surface-variant hover:text-light-error transition-colors shrink-0 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" strokeWidth={1.75} />
                    </button>
                  </div>
                  <span className="font-mono text-[11px] text-light-on-surface-variant">
                    سایز: {item.size} · {formatPrice(item.price)}
                  </span>
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, -1)}
                        aria-label="کاهش تعداد"
                        className="w-7 h-7 rounded-full border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                      <span className="font-mono text-xs font-medium tabular-nums min-w-[20px] text-center">
                        {formatFaNumber(item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(idx, 1)}
                        aria-label="افزایش تعداد"
                        className="w-7 h-7 rounded-full border border-light-outline-variant flex items-center justify-center hover:border-light-primary transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </div>
                    <span className="font-mono text-xs font-semibold text-light-primary tabular-nums">
                      {formatPrice(item.price * item.qty)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer: Coupon, Totals & Sandbox Payment */}
        <footer className="pt-4 border-t border-light-outline-variant flex flex-col gap-3">
          {/* Coupon */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleApplyCoupon();
                }}
                placeholder="کد تخفیف (VERA10)"
                aria-label="کد تخفیف"
                className="flex-1 px-4 py-2 rounded-full border border-light-outline-variant bg-light-surface font-body text-xs focus:border-light-primary focus:outline-none"
              />
              {discountRate > 0 ? (
                <button
                  type="button"
                  onClick={handleRemoveCoupon}
                  className="px-4 py-2 rounded-full border border-light-outline text-light-on-surface font-label text-xs font-medium cursor-pointer whitespace-nowrap"
                >
                  حذف کد
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="px-4 py-2 rounded-full bg-light-secondary text-light-on-secondary hover:bg-light-primary font-label text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  اعمال
                </button>
              )}
            </div>
            {couponFeedback && (
              <p
                className={`font-label text-[11px] px-2 ${
                  couponFeedback.valid ? 'text-success' : 'text-light-error'
                }`}
              >
                {couponFeedback.text}
              </p>
            )}
          </div>

          {/* Totals */}
          <div className="flex flex-col gap-1 text-sm">
            {discountRate > 0 && (
              <div className="flex items-center justify-between text-success text-xs">
                <span className="font-body">تخفیف (۱۰٪):</span>
                <span className="font-mono tabular-nums">-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex items-center justify-between text-light-on-surface-variant text-xs">
              <span className="font-body">هزینه ارسال VIP:</span>
              <span className="font-mono">رایگان</span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-headline text-sm font-semibold text-light-on-surface">
                مبلغ قابل پرداخت:
              </span>
              <span className="font-mono text-lg font-semibold text-light-primary tabular-nums">
                {formatPrice(total)}
              </span>
            </div>
          </div>

          {/* Sandbox Payment Gateway Simulator */}
          <div className="p-3.5 rounded-lg bg-light-surface-container border border-light-outline-variant flex flex-col gap-2.5">
            <span className="font-label text-[11px] text-light-on-surface-variant">
              درگاه پرداخت آزمایشی (Sandbox Mode — غیرواقعی)
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handlePayment('Successful')}
                className="px-3 py-2 rounded-full bg-success text-on-success font-label text-[11px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                پرداخت موفق
              </button>
              <button
                type="button"
                onClick={() => handlePayment('Pending')}
                className="px-3 py-2 rounded-full bg-warning text-on-warning font-label text-[11px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                در انتظار
              </button>
              <button
                type="button"
                onClick={() => handlePayment('Failed')}
                className="px-3 py-2 rounded-full bg-light-error text-light-on-error font-label text-[11px] font-medium hover:opacity-90 transition-opacity cursor-pointer"
              >
                ناموفق
              </button>
              <button
                type="button"
                onClick={() => handlePayment('Cancelled')}
                className="px-3 py-2 rounded-full border border-light-outline text-light-on-surface font-label text-[11px] font-medium hover:bg-light-surface-container-high transition-colors cursor-pointer"
              >
                لغو شده
              </button>
            </div>
            {paymentMessage && (
              <p
                className={`font-label text-[11px] leading-relaxed px-3 py-2 rounded-md border ${
                  statusTone[paymentMessage.status]
                }`}
              >
                {paymentMessage.text}
              </p>
            )}
          </div>
        </footer>
      </aside>
    </div>
  );
}
