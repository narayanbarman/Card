import { ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { toBengaliDigits } from '../types/card';

interface ScratchRevealProps {
  cardId: number;
  label?: string;
  compact?: boolean;
  className?: string;
  children: ReactNode;
  onScratchTick?: () => void;
  onRevealComplete?: () => void;
}

const REVEAL_THRESHOLD = 0.42;
const MIN_SCRATCH_DISTANCE_PX = 45;
const MIN_SCRATCH_STEPS = 4;

export function ScratchReveal({
  cardId,
  label = 'স্ক্র্যাচ কার্ড · গোপন তথ্য',
  compact = false,
  className = '',
  children,
  onScratchTick,
  onRevealComplete,
}: ScratchRevealProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const drawingRef = useRef(false);
  const hasScratchedRef = useRef(false);
  const revealedRef = useRef(false);
  const lastSizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const lastTickRef = useRef(0);
  const strokeCountRef = useRef(0);
  const totalDistRef = useRef(0);
  const onScratchTickRef = useRef(onScratchTick);
  const onRevealCompleteRef = useRef(onRevealComplete);

  useEffect(() => {
    onScratchTickRef.current = onScratchTick;
    onRevealCompleteRef.current = onRevealComplete;
  }, [onScratchTick, onRevealComplete]);

  const [foilPainted, setFoilPainted] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [progressPct, setProgressPct] = useState(0);
  const [celebrate, setCelebrate] = useState(false);

  const foilPaintedRef = useRef(false);
  useEffect(() => {
    foilPaintedRef.current = foilPainted;
  }, [foilPainted]);

  const paintFoil = useCallback(
    (force = false) => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container || revealedRef.current) return;

      const width = Math.floor(container.offsetWidth);
      const height = Math.floor(container.offsetHeight);
      if (width < 40 || height < 32) return;

      const dw = Math.abs(width - lastSizeRef.current.w);
      const dh = Math.abs(height - lastSizeRef.current.h);

      // Preserve user's partial scratch progress across tiny layout jitter
      if (!force && hasScratchedRef.current && dw < 28 && dh < 28) {
        return;
      }
      if (!force && lastSizeRef.current.w > 0 && dw <= 2 && dh <= 2) {
        return;
      }

      if (hasScratchedRef.current && (force || dw >= 28 || dh >= 28)) {
        hasScratchedRef.current = false;
        strokeCountRef.current = 0;
        totalDistRef.current = 0;
        setProgressPct(0);
      }

      lastSizeRef.current = { w: width, h: height };
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      // Rich opaque metallic golden foil
      const grad = ctx.createLinearGradient(0, 0, width, height);
      grad.addColorStop(0, '#c26905');
      grad.addColorStop(0.22, '#f59e0b');
      grad.addColorStop(0.48, '#fde047');
      grad.addColorStop(0.72, '#f59e0b');
      grad.addColorStop(1, '#b45309');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Soft vertical gloss sheen
      const sheen = ctx.createLinearGradient(0, 0, 0, height);
      sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
      sheen.addColorStop(1, 'rgba(120,53,15,0.16)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, width, height);

      // Diagonal foil texture stripes
      ctx.strokeStyle = 'rgba(255,255,255,0.24)';
      ctx.lineWidth = 9;
      for (let x = -height; x < width + height; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x + height, height);
        ctx.stroke();
      }

      // Sparkle flecks
      ctx.fillStyle = 'rgba(255,255,255,0.68)';
      const dotCount = compact ? 10 : 18;
      for (let i = 0; i < dotCount; i++) {
        const px = ((i * 67 + 17) % Math.max(12, width - 20)) + 10;
        const py = ((i * 41 + 9) % Math.max(10, height - 14)) + 7;
        ctx.beginPath();
        ctx.arc(px, py, (i % 3) + 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Dashed scratch-ticket frame
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.3)';
      ctx.lineWidth = 1.4;
      ctx.setLineDash([5, 4]);
      ctx.strokeRect(6, 6, Math.max(4, width - 12), Math.max(4, height - 12));
      ctx.setLineDash([]);

      // Etched Bengali prompt
      ctx.fillStyle = 'rgba(69, 26, 3, 0.94)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (compact || height < 76) {
        const fs = width < 280 ? 12.5 : 13.5;
        ctx.font = `800 ${fs}px "Baloo Da 2", "Hind Siliguri", sans-serif`;
        ctx.fillText('✨ এখানে আঙুল ঘষে উত্তর/তথ্য দেখুন ✨', width / 2, height / 2);
      } else {
        const fs = width < 290 ? 14.5 : 16;
        ctx.font = `800 ${fs}px "Baloo Da 2", "Hind Siliguri", sans-serif`;
        ctx.fillText('✨ এখানে আঙুল দিয়ে ঘষুন ✨', width / 2, height / 2 - 11);
        ctx.fillStyle = 'rgba(92, 38, 8, 0.86)';
        ctx.font = `600 ${Math.max(11.5, fs - 3)}px "Hind Siliguri", sans-serif`;
        ctx.fillText('মূল তথ্য পড়তে সোনালি অংশ ঘষে খুলুন', width / 2, height / 2 + 12);
      }

      // Verify canvas pixels are truly opaque before uncovering content beneath
      let opaqueOk = true;
      try {
        const pts = [
          [Math.floor(canvas.width * 0.25), Math.floor(canvas.height * 0.25)],
          [Math.floor(canvas.width * 0.5), Math.floor(canvas.height * 0.5)],
          [Math.floor(canvas.width * 0.75), Math.floor(canvas.height * 0.75)],
        ];
        opaqueOk = pts.every(([sx, sy]) => ctx.getImageData(sx, sy, 1, 1).data[3] >= 250);
      } catch {
        opaqueOk = false;
      }

      if (opaqueOk) {
        foilPaintedRef.current = true;
        setFoilPainted(true);
      }
    },
    [compact]
  );

  // Reset strictly sealed before first paint on every card change
  useLayoutEffect(() => {
    revealedRef.current = false;
    hasScratchedRef.current = false;
    drawingRef.current = false;
    lastPointRef.current = null;
    strokeCountRef.current = 0;
    totalDistRef.current = 0;
    lastSizeRef.current = { w: 0, h: 0 };
    foilPaintedRef.current = false;

    setFoilPainted(false);
    setRevealed(false);
    setProgressPct(0);
    setCelebrate(false);

    paintFoil(true);
  }, [cardId, paintFoil]);

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => paintFoil(false));
    const timer = window.setTimeout(() => paintFoil(false), 180);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      observer = new ResizeObserver(() => {
        if (!revealedRef.current) {
          paintFoil(false);
        }
      });
      observer.observe(containerRef.current);
    }

    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      observer?.disconnect();
    };
  }, [cardId, paintFoil]);

  // Fast 16x12 sampled alpha check — buttery 60fps on budget Android devices
  const checkClearedRatio = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealedRef.current || !hasScratchedRef.current) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const { width, height } = canvas;
    if (width < 4 || height < 4) return;

    try {
      const data = ctx.getImageData(0, 0, width, height).data;
      const cols = 16;
      const rows = 10;
      let cleared = 0;
      const total = cols * rows;
      for (let r = 0; r < rows; r++) {
        const y = Math.floor(((r + 0.5) / rows) * height);
        for (let c = 0; c < cols; c++) {
          const x = Math.floor(((c + 0.5) / cols) * width);
          const idx = (y * width + x) * 4 + 3;
          if (data[idx] < 128) cleared += 1;
        }
      }
      const ratio = cleared / total;
      const pct = Math.min(100, Math.round((ratio / REVEAL_THRESHOLD) * 100));
      setProgressPct(pct);

      if (
        ratio >= REVEAL_THRESHOLD &&
        totalDistRef.current >= MIN_SCRATCH_DISTANCE_PX &&
        strokeCountRef.current >= MIN_SCRATCH_STEPS
      ) {
        revealedRef.current = true;
        setRevealed(true);
        setProgressPct(100);
        setCelebrate(true);
        onRevealCompleteRef.current?.();
        window.setTimeout(() => setCelebrate(false), 850);
      }
    } catch {
      // Keep sealed on restricted WebView failures
    }
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      const canvas = canvasRef.current;
      if (!canvas || revealedRef.current || !foilPaintedRef.current) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const layoutW = lastSizeRef.current.w || canvas.offsetWidth || rect.width;
      const layoutH = lastSizeRef.current.h || canvas.offsetHeight || rect.height;
      const x = ((clientX - rect.left) / rect.width) * layoutW;
      const y = ((clientY - rect.top) / rect.height) * layoutH;

      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const brushSize = compact ? 38 : layoutW < 360 ? 44 : 52;
      hasScratchedRef.current = true;
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = brushSize;

      if (lastPointRef.current) {
        const dx = x - lastPointRef.current.x;
        const dy = y - lastPointRef.current.y;
        totalDistRef.current += Math.hypot(dx, dy);
        ctx.beginPath();
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
        ctx.lineTo(x, y);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(x, y, brushSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      lastPointRef.current = { x, y };

      const now = performance.now();
      if (now - lastTickRef.current > 85) {
        lastTickRef.current = now;
        onScratchTickRef.current?.();
      }

      strokeCountRef.current += 1;
      if (strokeCountRef.current % 3 === 0) {
        checkClearedRatio();
      }
    },
    [compact, checkClearedRatio]
  );

  // Direct native Touch + Mouse listeners (avoids Android WebView pointer-event cancellation bugs!)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (!foilPaintedRef.current || revealedRef.current) return;
      drawingRef.current = true;
      lastPointRef.current = null;
      const t = e.touches[0];
      scratchAt(t.clientX, t.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!drawingRef.current || e.touches.length === 0) return;
      e.preventDefault();
      e.stopPropagation();
      const t = e.touches[0];
      scratchAt(t.clientX, t.clientY);
    };

    const onTouchEnd = (e: TouchEvent) => {
      e.stopPropagation();
      if (!drawingRef.current) return;
      drawingRef.current = false;
      lastPointRef.current = null;
      checkClearedRatio();
    };

    const onMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (!foilPaintedRef.current || revealedRef.current) return;
      drawingRef.current = true;
      lastPointRef.current = null;
      scratchAt(e.clientX, e.clientY);
    };

    const onWindowMouseMove = (e: MouseEvent) => {
      if (!drawingRef.current) return;
      scratchAt(e.clientX, e.clientY);
    };

    const onWindowMouseUp = () => {
      if (!drawingRef.current) return;
      drawingRef.current = false;
      lastPointRef.current = null;
      checkClearedRatio();
    };

    canvas.addEventListener('touchstart', onTouchStart, { passive: false });
    canvas.addEventListener('touchmove', onTouchMove, { passive: false });
    canvas.addEventListener('touchend', onTouchEnd);
    canvas.addEventListener('touchcancel', onTouchEnd);
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onWindowMouseMove);
    window.addEventListener('mouseup', onWindowMouseUp);

    return () => {
      canvas.removeEventListener('touchstart', onTouchStart);
      canvas.removeEventListener('touchmove', onTouchMove);
      canvas.removeEventListener('touchend', onTouchEnd);
      canvas.removeEventListener('touchcancel', onTouchEnd);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onWindowMouseMove);
      window.removeEventListener('mouseup', onWindowMouseUp);
    };
  }, [cardId, revealed, scratchAt, checkClearedRatio]);

  const stopBubble = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <div
      data-scratch-zone="true"
      onPointerDown={stopBubble}
      onPointerMove={stopBubble}
      onPointerUp={stopBubble}
      onTouchStart={stopBubble}
      onTouchMove={stopBubble}
      onTouchEnd={stopBubble}
      className={`rounded-2xl sm:rounded-3xl border-2 border-amber-300/90 dark:border-amber-500/45 bg-gradient-to-br from-amber-50 via-yellow-50/85 to-orange-50/85 dark:from-amber-950/40 dark:via-slate-900 dark:to-orange-950/30 p-2 sm:p-3.5 shadow-sm touch-none select-none ${className}`}
    >
      <div className="mb-1 sm:mb-2 flex items-center justify-between gap-2 px-0.5">
        <span className="inline-flex items-center gap-1 text-[10.5px] sm:text-[12.5px] font-bold text-amber-800 dark:text-amber-300 truncate">
          <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-amber-500 shrink-0" />
          <span className="truncate">{label}</span>
        </span>
        <span
          className={`shrink-0 text-[10px] sm:text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-full ${
            revealed
              ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
              : 'bg-amber-200/80 text-amber-900 dark:bg-amber-500/25 dark:text-amber-200'
          }`}
        >
          {revealed
            ? 'খুলে গেছে ✓'
            : progressPct > 0
              ? `${toBengaliDigits(progressPct)}%`
              : 'ঘষুন'}
        </span>
      </div>

      <div
        ref={containerRef}
        className={`relative w-full overflow-hidden rounded-xl sm:rounded-2xl border border-amber-300/85 dark:border-amber-600/50 bg-white dark:bg-slate-800/95 transition-transform ${
          compact ? 'min-h-[54px] sm:min-h-[66px] px-3 py-2 flex items-center justify-center' : 'min-h-[112px] sm:min-h-[146px] p-2.5 sm:p-4'
        } ${celebrate ? 'animate-option-correct ring-2 ring-amber-400' : ''}`}
      >
        {/* Content stays strictly invisible until opaque foil canvas alpha is verified */}
        <div
          aria-hidden={!revealed}
          className={`${revealed || foilPainted ? 'opacity-100 visible' : 'opacity-0 invisible'} ${
            revealed ? 'select-text' : 'select-none pointer-events-none'
          } ${compact ? 'text-center w-full' : 'w-full'}`}
        >
          {children}
        </div>

        {/* Interactive Gold Foil Canvas — direct native touch + mouse, full opacity always */}
        {!revealed && (
          <canvas
            ref={canvasRef}
            style={{ touchAction: 'none' }}
            className="absolute inset-0 z-20 h-full w-full cursor-pointer touch-none select-none"
            aria-label="আঙুল দিয়ে ঘষে মূল তথ্য দেখুন"
          />
        )}

        {/* Solid opaque golden fallback shield shown before canvas alpha is verified */}
        {!revealed && !foilPainted && (
          <div
            aria-hidden="true"
            className="absolute inset-0 z-30 flex flex-col items-center justify-center gap-0.5 bg-gradient-to-br from-amber-600 via-yellow-300 to-amber-600 text-amber-950 font-display text-center px-3"
          >
            <span className={`${compact ? 'text-[12.5px]' : 'text-[14.5px] sm:text-[16px]'} font-extrabold`}>
              ✨ এখানে আঙুল দিয়ে ঘষুন ✨
            </span>
            {!compact && (
              <span className="text-[11.5px] font-semibold opacity-85">
                মূল তথ্য পড়তে সোনালি অংশ ঘষে খুলুন
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
