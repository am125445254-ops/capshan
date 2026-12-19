import { useEffect, useRef, useState } from 'react';
import {
  Heart,
  Rotate3d,
  RotateCcw,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  JACKET_SIZES,
  formatPrice,
  type JacketSize,
  type Product,
} from '../data/products';
import { JacketImage } from './JacketImage';

interface InspectionModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: JacketSize) => void;
  onToggleWishlist: (product: Product) => void;
}

export function InspectionModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: InspectionModalProps) {
  const [selectedSize, setSelectedSize] = useState<JacketSize>('M');
  const [zoomed, setZoomed] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const dragRef = useRef({ active: false, startX: 0, startY: 0, startRotX: 0, startRotY: 0 });

  useEffect(() => {
    if (!product) return;
    setSelectedSize('M');
    setZoomed(false);
    setRotation({ x: 0, y: 0 });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startRotX: rotation.x,
      startRotY: rotation.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    setRotation({
      y: Math.max(-42, Math.min(42, dragRef.current.startRotY + dx * 0.35)),
      x: Math.max(-18, Math.min(18, dragRef.current.startRotX - dy * 0.2)),
    });
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  const sheenX = 50 + rotation.y * 1.1;
  const sheenY = 50 - rotation.x * 1.4;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-dark-surface-dim/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inspection-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-xl bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant shadow-2xl grid grid-cols-1 lg:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 3D Interactive Stage */}
        <div className="lg:col-span-6 bg-dark-surface-container-lowest p-6 lg:p-8 flex flex-col items-center justify-between gap-4 relative">
          <div className="w-full flex items-center justify-between gap-2">
            <span className="font-mono text-xs text-accent tracking-wider">
              SKU: {product.id}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRotation({ x: 0, y: 0 })}
                aria-label="بازنشانی زاویه"
                className="w-9 h-9 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
              </button>
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="inline-flex items-center gap-1.5 px-3.5 h-9 rounded-full border border-dark-outline-variant text-xs font-label hover:bg-dark-surface-container-high transition-colors cursor-pointer whitespace-nowrap"
              >
                {zoomed ? (
                  <ZoomOut className="w-4 h-4" strokeWidth={1.75} />
                ) : (
                  <ZoomIn className="w-4 h-4" strokeWidth={1.75} />
                )}
                <span>{zoomed ? 'کوچک‌نمایی' : 'بزرگنمایی'}</span>
              </button>
            </div>
          </div>

          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className="jacket-3d-stage w-full h-72 sm:h-80 lg:h-96 flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-none"
          >
            <div
              className="jacket-3d-card relative w-64 sm:w-72 h-72 sm:h-80 rounded-lg overflow-hidden shadow-2xl border border-dark-outline-variant/50 bg-light-surface-container transition-transform duration-100 ease-out"
              style={{
                transform: `rotateY(${rotation.y}deg) rotateX(${rotation.x}deg) scale(${
                  zoomed ? 1.05 : 1
                })`,
              }}
            >
              <JacketImage
                src={product.image}
                alt={product.name}
                colorHex={product.colorHex}
                brand={product.brand}
                className={`w-full h-full object-contain p-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none ${
                  zoomed ? 'scale-140' : 'scale-100'
                }`}
              />
              {/* Dynamic studio specular reflection */}
              <div
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  background: `radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,248,240,0.75) 0%, rgba(255,248,240,0) 60%)`,
                }}
              />
            </div>
          </div>

          <div className="flex items-center gap-2 text-dark-on-surface-variant text-xs font-label">
            <Rotate3d className="w-4 h-4 text-accent" strokeWidth={1.75} />
            <span>برای چرخش زاویه سه‌بعدی روی تصویر بکشید</span>
          </div>
        </div>

        {/* Product Details */}
        <div className="lg:col-span-6 p-6 lg:p-8 flex flex-col justify-between gap-6">
          <div className="flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-label text-xs text-accent flex items-center gap-2">
                  <span>{product.brand}</span>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-dark-outline"
                      style={{ backgroundColor: product.colorHex }}
                    />
                    {product.colorName}
                  </span>
                </span>
                <h2
                  id="inspection-modal-title"
                  className="font-display text-2xl sm:text-3xl font-semibold text-dark-on-surface mt-1 leading-tight"
                >
                  {product.name}
                </h2>
                <p className="font-body text-sm text-dark-on-surface-variant mt-1">
                  {product.faName}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="بازگشت به رگال"
                className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center hover:bg-dark-surface-container-high shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-2xl font-semibold text-dark-primary tabular-nums">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-dark-on-surface-variant line-through tabular-nums">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
              <span className="px-3 py-1 rounded-full bg-success text-on-success font-label text-[11px] font-medium">
                موجود در انبار
              </span>
            </div>

            <p className="font-body text-sm text-dark-on-surface-variant leading-relaxed">
              {product.desc}
            </p>

            {/* Technical Specs */}
            <div className="p-4 rounded-lg bg-dark-surface-container-low border border-dark-outline-variant/60 flex flex-col gap-1.5">
              <span className="font-label text-xs font-semibold text-dark-on-surface">
                مشخصات فنی و متریال:
              </span>
              <span className="font-body text-sm text-dark-on-surface-variant leading-relaxed">
                {product.specs}
              </span>
            </div>

            {/* Size Selector */}
            <div className="flex flex-col gap-2">
              <span className="font-label text-xs font-medium text-dark-on-surface">
                انتخاب سایز:
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {JACKET_SIZES.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[52px] h-10 px-4 rounded-full font-mono text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-dark-primary text-dark-on-primary'
                          : 'border border-dark-outline-variant text-dark-on-surface hover:border-accent'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch gap-2.5 pt-4 border-t border-dark-outline-variant">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product, selectedSize);
                onClose();
              }}
              className="flex-1 h-12 inline-flex items-center justify-center gap-2 px-6 rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.85} />
              <span>افزودن به سبد خرید</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-label={isWishlisted ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              className={`h-12 w-12 rounded-full border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-accent bg-accent/15 text-accent'
                  : 'border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high'
              }`}
            >
              <Heart
                className={`w-5 h-5 ${isWishlisted ? 'fill-accent text-accent' : ''}`}
                strokeWidth={1.75}
              />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="h-12 px-5 rounded-full border border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
            >
              بازگشت به رگال
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
