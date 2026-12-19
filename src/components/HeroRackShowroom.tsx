import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Focus,
  Rotate3d,
} from 'lucide-react';
import { formatPrice, type Product } from '../data/products';
import { JacketImage } from './JacketImage';

interface HeroRackShowroomProps {
  products: Product[];
  onInspectJacket: (product: Product) => void;
}

export function HeroRackShowroom({ products, onInspectJacket }: HeroRackShowroomProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pointerParallaxRef = useRef({ x: 0, y: 0 });
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startOffset: 0,
    moved: false,
  });

  const [rackOffset, setRackOffset] = useState(0);
  const [hoveredProduct, setHoveredProduct] = useState<Product | null>(null);
  const [activeDotIdx, setActiveDotIdx] = useState(Math.floor(products.length / 2));
  const [isDragging, setIsDragging] = useState(false);

  const MAX_OFFSET = 420;

  // Initialize architectural Three.js studio rack & floor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const initialW = canvas.clientWidth || 1280;
    const initialH = canvas.clientHeight || 520;
    renderer.setSize(initialW, initialH, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const camera = new THREE.PerspectiveCamera(40, initialW / initialH, 0.1, 100);
    camera.position.set(0, 0.55, 8.6);

    // Warm studio lighting rig
    const ambient = new THREE.AmbientLight(0xfff4e6, 0.85);
    scene.add(ambient);

    const keySpot = new THREE.SpotLight(0xffe0be, 2.2, 34, Math.PI / 4, 0.6, 1.2);
    keySpot.position.set(0, 7, 5.5);
    scene.add(keySpot);

    const warmRimLeft = new THREE.PointLight(0xc8a487, 1.2, 18);
    warmRimLeft.position.set(-6.5, 2.8, 2.2);
    scene.add(warmRimLeft);

    const warmRimRight = new THREE.PointLight(0xc8a487, 1.2, 18);
    warmRimRight.position.set(6.5, 2.8, 2.2);
    scene.add(warmRimRight);

    // Studio floor with soft sheen
    const floorGeo = new THREE.PlaneGeometry(34, 18);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x1a1512,
      roughness: 0.58,
      metalness: 0.25,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.35;
    scene.add(floor);

    // Subtle reflective runner directly beneath rack
    const runnerGeo = new THREE.PlaneGeometry(16, 2.4);
    const runnerMat = new THREE.MeshStandardMaterial({
      color: 0x261f1b,
      roughness: 0.35,
      metalness: 0.45,
    });
    const runner = new THREE.Mesh(runnerGeo, runnerMat);
    runner.rotation.x = -Math.PI / 2;
    runner.position.y = -2.34;
    runner.position.z = -0.15;
    scene.add(runner);

    // Architectural brushed-bronze rack frame stanchions
    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xc8a487,
      roughness: 0.32,
      metalness: 0.85,
    });
    const pillarGeo = new THREE.CylinderGeometry(0.055, 0.055, 4.9, 24);
    const baseGeo = new THREE.BoxGeometry(0.45, 0.06, 1.4);

    const leftPillar = new THREE.Mesh(pillarGeo, bronzeMat);
    leftPillar.position.set(-7.1, 0.1, -0.35);
    scene.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, bronzeMat);
    rightPillar.position.set(7.1, 0.1, -0.35);
    scene.add(rightPillar);

    const leftBase = new THREE.Mesh(baseGeo, bronzeMat);
    leftBase.position.set(-7.1, -2.32, -0.35);
    scene.add(leftBase);

    const rightBase = new THREE.Mesh(baseGeo, bronzeMat);
    rightBase.position.set(7.1, -2.32, -0.35);
    scene.add(rightBase);

    const rearRailGeo = new THREE.CylinderGeometry(0.035, 0.035, 14.3, 24);
    rearRailGeo.rotateZ(Math.PI / 2);
    const rearRail = new THREE.Mesh(rearRailGeo, bronzeMat);
    rearRail.position.set(0, -1.9, -0.35);
    scene.add(rearRail);

    let rafId = 0;
    const targetPos = { x: 0, y: 0.55 };

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      targetPos.x = pointerParallaxRef.current.x * 0.55;
      targetPos.y = 0.55 + pointerParallaxRef.current.y * 0.25;
      camera.position.x += (targetPos.x - camera.position.x) * 0.05;
      camera.position.y += (targetPos.y - camera.position.y) * 0.05;
      camera.lookAt(0, -0.1, 0);
      renderer.render(scene, camera);
    };
    animate();

    const resizeObserver = new ResizeObserver(() => {
      if (!canvas) return;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    resizeObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      floorGeo.dispose();
      floorMat.dispose();
      runnerGeo.dispose();
      runnerMat.dispose();
      pillarGeo.dispose();
      baseGeo.dispose();
      rearRailGeo.dispose();
      bronzeMat.dispose();
      renderer.dispose();
    };
  }, []);

  const clampOffset = (value: number) => Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, value));

  const updateActiveDotFromOffset = (offset: number) => {
    const step = (MAX_OFFSET * 2) / Math.max(1, products.length - 1);
    const normalized = Math.round((MAX_OFFSET - offset) / step);
    setActiveDotIdx(Math.max(0, Math.min(products.length - 1, normalized)));
  };

  const nudgeRack = (dir: -1 | 1) => {
    setRackOffset((prev) => {
      const next = clampOffset(prev + dir * 210);
      updateActiveDotFromOffset(next);
      return next;
    });
  };

  const focusRackIndex = (idx: number) => {
    const centerIndex = (products.length - 1) / 2;
    const next = clampOffset((centerIndex - idx) * 165);
    setRackOffset(next);
    setActiveDotIdx(idx);
  };

  const resetRackCamera = () => {
    setRackOffset(0);
    setActiveDotIdx(Math.floor(products.length / 2));
    pointerParallaxRef.current = { x: 0, y: 0 };
  };

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: rackOffset,
      moved: false,
    };
    setIsDragging(true);
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const stage = stageRef.current;
    if (stage) {
      const rect = stage.getBoundingClientRect();
      pointerParallaxRef.current = {
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * -2,
      };
    }

    if (!dragStateRef.current.active) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.moved = true;
    }
    const next = clampOffset(dragStateRef.current.startOffset + dx);
    setRackOffset(next);
    updateActiveDotFromOffset(next);
  };

  const handleStagePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handleCardClick = (product: Product) => {
    if (dragStateRef.current.moved) {
      dragStateRef.current.moved = false;
      return;
    }
    onInspectJacket(product);
  };

  return (
    <section
      id="hero-showroom"
      className="relative min-h-screen bg-dark-surface text-dark-on-surface pt-20 flex flex-col justify-between overflow-hidden"
    >
      {/* Ambient Studio Top Lighting */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-dark-primary-container/40 via-dark-primary-container/10 to-transparent" />

      {/* Hero Copy */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 pt-6 lg:pt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-xl flex flex-col gap-3">
          <span className="font-mono text-xs sm:text-[13px] text-accent tracking-[0.18em] uppercase">
            Winter 2026 · 3D Atelier Showroom
          </span>
          <h1 className="font-headline text-2xl sm:text-3xl lg:text-4xl font-bold text-dark-on-surface leading-[1.35] text-balance">
            رگال سه‌بعدی کاپشن‌های لوکس؛ لمسِ دیجیتالِ معماریِ پوشاک
          </h1>
          <p className="font-body text-sm sm:text-base text-dark-on-surface-variant leading-relaxed max-w-prose">
            رگال را با ماوس یا لمس حرکت دهید، روی هر کاپشن مکث کنید و برای جداسازی از رگال و بررسی دقیق متریال، سایز و رنگ کلیک کنید.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="#collection"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-dark-primary text-dark-on-primary hover:bg-accent font-label text-sm font-semibold transition-all duration-200 active:scale-95 whitespace-nowrap"
          >
            <span>کاوش در کلکسیون</span>
            <ArrowDown className="w-4 h-4" strokeWidth={2} />
          </a>
          <button
            type="button"
            onClick={() => {
              const featured = products.find((p) => p.id === 'AV-03') || products[0];
              onInspectJacket(featured);
            }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-dark-outline text-dark-on-surface hover:bg-dark-surface-container-high font-label text-sm font-medium transition-colors whitespace-nowrap cursor-pointer"
          >
            <Rotate3d className="w-4 h-4 text-accent" strokeWidth={1.75} />
            <span>خرید فوری منتخب</span>
          </button>
        </div>
      </div>

      {/* Interactive 3D Clothing Rack Stage */}
      <div
        ref={stageRef}
        id="rack-stage-container"
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onPointerLeave={() => {
          handleStagePointerUp();
          setHoveredProduct(null);
        }}
        className={`relative flex-1 w-full min-h-[450px] lg:min-h-[520px] flex items-center justify-center my-4 overflow-hidden select-none touch-pan-y ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {/* Three.js WebGL Studio Canvas */}
        <canvas
          ref={canvasRef}
          id="three-rack-canvas"
          className="absolute inset-0 w-full h-full block pointer-events-none"
        />

        {/* Subtle radial spotlight behind garments */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 42%, rgba(200,164,135,0.14) 0%, rgba(22,19,16,0) 70%)',
          }}
        />

        {/* Brushed Bronze Top Rail + Hanging Jackets */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center">
          {/* Top Metallic Rod */}
          <div className="relative w-full h-2 rounded-full bg-gradient-to-r from-dark-outline-variant/60 via-accent to-dark-outline-variant/60 shadow-[0_6px_18px_rgba(0,0,0,0.55)] mb-0.5">
            <div className="absolute inset-x-0 top-0 h-[1px] bg-white/40 rounded-full" />
          </div>

          <div
            className={`w-full flex items-start justify-center gap-4 lg:gap-6 py-2 will-change-transform ${
              isDragging ? '' : 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]'
            }`}
            style={{
              transform: `translateX(${rackOffset}px)`,
              perspective: '1200px',
            }}
          >
            {products.map((prod, idx) => {
              const isHovered = hoveredProduct?.id === prod.id;
              return (
                <button
                  key={prod.id}
                  type="button"
                  onClick={() => handleCardClick(prod)}
                  onMouseEnter={() => {
                    setHoveredProduct(prod);
                    setActiveDotIdx(idx);
                  }}
                  onMouseLeave={() => setHoveredProduct(null)}
                  className="group relative w-40 sm:w-44 lg:w-48 shrink-0 flex flex-col items-center text-center cursor-pointer transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:scale-[1.04] focus:outline-none focus-visible:-translate-y-2"
                >
                  {/* Brushed Bronze Hook */}
                  <div className="w-5 h-5 border-t-2 border-r-2 border-l-2 border-accent rounded-t-full -mb-1 relative z-10" />
                  {/* Contoured Hanger Shoulder */}
                  <div className="w-24 h-2.5 rounded-t-full rounded-b-sm bg-gradient-to-b from-dark-primary-container to-dark-surface-container-lowest border border-accent/60 mb-1 shadow-md" />

                  {/* Jacket Studio Frame */}
                  <div
                    className={`relative w-full h-60 sm:h-68 lg:h-72 rounded-md overflow-hidden bg-light-surface-container border shadow-2xl transition-all duration-300 ${
                      isHovered
                        ? 'border-accent shadow-[0_24px_45px_rgba(0,0,0,0.65)]'
                        : 'border-dark-outline-variant/60'
                    }`}
                  >
                    <JacketImage
                      src={prod.image}
                      alt={prod.name}
                      colorHex={prod.colorHex}
                      brand={prod.brand}
                      className="w-full h-full object-contain p-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                    />
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-dark-surface/85 text-dark-on-surface font-mono text-[10px] tracking-wider">
                      {prod.id}
                    </span>
                    {prod.originalPrice && (
                      <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-light-secondary text-light-on-secondary font-label text-[10px] font-medium">
                        تخفیف
                      </span>
                    )}
                  </div>

                  {/* Minimal Label Below Garment */}
                  <div className="mt-3 opacity-85 group-hover:opacity-100 transition-opacity">
                    <span className="block font-display text-lg font-semibold text-dark-on-surface leading-tight tracking-wide">
                      {prod.brand}
                    </span>
                    <span className="block font-mono text-xs text-accent tabular-nums mt-0.5">
                      {formatPrice(prod.price)}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Floating Hover Tooltip Card */}
        {hoveredProduct && !isDragging && (
          <div className="pointer-events-none hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-5 py-3 rounded-lg bg-dark-surface-container/95 backdrop-blur-md border border-dark-outline-variant shadow-2xl items-center gap-5">
            <div className="flex flex-col text-right">
              <span className="font-mono text-xs text-accent tracking-wider">
                {hoveredProduct.brand}
              </span>
              <span className="font-display text-lg font-semibold text-dark-on-surface leading-snug">
                {hoveredProduct.name}
              </span>
            </div>
            <div className="h-8 w-px bg-dark-outline-variant" />
            <div className="flex flex-col items-end">
              <span className="font-mono text-sm font-medium text-dark-primary tabular-nums">
                {formatPrice(hoveredProduct.price)}
              </span>
              <span className="font-label text-[11px] text-dark-on-surface-variant">
                کلیک برای جداسازی از رگال
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Rack Controls */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 lg:px-8 pb-6 flex flex-wrap items-center justify-between gap-4 border-t border-dark-outline-variant/35 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => nudgeRack(-1)}
            aria-label="حرکت رگال به راست"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high hover:border-accent transition-colors cursor-pointer"
          >
            <ChevronRight className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={() => nudgeRack(1)}
            aria-label="حرکت رگال به چپ"
            className="w-10 h-10 rounded-full border border-dark-outline-variant flex items-center justify-center text-dark-on-surface hover:bg-dark-surface-container-high hover:border-accent transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-[18px] h-[18px]" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={resetRackCamera}
            className="inline-flex items-center gap-1.5 px-4 h-10 rounded-full border border-dark-outline-variant text-dark-on-surface-variant hover:text-dark-on-surface hover:bg-dark-surface-container-high transition-colors font-label text-xs font-medium cursor-pointer whitespace-nowrap"
          >
            <Focus className="w-4 h-4" strokeWidth={1.75} />
            <span>بازنشانی دوربین</span>
          </button>
        </div>

        {/* Quick Jacket Selector Dots */}
        <div className="flex items-center gap-2" role="group" aria-label="انتخاب سریع کاپشن روی رگال">
          {products.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => focusRackIndex(idx)}
              aria-label={`انتخاب ${p.name}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                activeDotIdx === idx
                  ? 'w-7 bg-accent'
                  : 'w-2.5 bg-dark-outline hover:bg-dark-primary'
              }`}
            />
          ))}
        </div>

        <a
          href="#collection"
          className="hidden md:inline-flex items-center gap-1.5 text-dark-on-surface-variant hover:text-accent transition-colors font-label text-xs font-medium whitespace-nowrap"
        >
          <span>اسکرول به کلکسیون</span>
          <ArrowDown className="w-3.5 h-3.5 animate-bounce" strokeWidth={1.85} />
        </a>
      </div>
    </section>
  );
}
