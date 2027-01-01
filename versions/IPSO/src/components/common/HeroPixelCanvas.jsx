import { useEffect, useRef } from 'react';

const CELL_SIZE = 32; // Fixed 32px x 32px grid square size
const ACTIVATION_RADIUS = 84; // Radius around cursor to sample candidate cells
const SAFETY_MARGIN = 10; // Margin around text/interactive elements

// IPSO Brand Color Palette for pixel cube illumination
const BRAND_COLORS = [
  '#1E5F2F', // IPSO Dark Green (Primary)
  '#72B164', // IPSO Supporting Green
  '#1E5F2F', // Dark Green (weighted higher)
  '#72B164', // Supporting Green (weighted higher)
  '#F26522', // IPSO Orange (Occasional subtle accent)
  '#F58357', // IPSO Supporting Orange
];

export function HeroPixelCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const section = canvas.closest('section') || canvas.parentElement;
    if (!section) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // Check prefers-reduced-motion for motion tuning (slower, simplified fade rather than disabling)
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = window.devicePixelRatio || 1;

    // Active illuminated cells indexed by "col,row"
    const activeCells = new Map();

    // Cache of exclusion bounding boxes (relative to the section)
    let exclusionRects = [];
    let lastExclusionUpdate = 0;

    const updateExclusionRects = () => {
      const now = performance.now();
      if (now - lastExclusionUpdate < 120) return;
      lastExclusionUpdate = now;

      const sectionRect = section.getBoundingClientRect();
      const elementsToExclude = section.querySelectorAll(
        'h1, p, a, button, [data-exclude-pixels="true"]'
      );

      const rects = [];
      elementsToExclude.forEach((el) => {
        const r = el.getBoundingClientRect();
        rects.push(
          new DOMRect(
            r.left - sectionRect.left - SAFETY_MARGIN,
            r.top - sectionRect.top - SAFETY_MARGIN,
            r.width + SAFETY_MARGIN * 2,
            r.height + SAFETY_MARGIN * 2
          )
        );
      });
      exclusionRects = rects;
    };

    const isCellExcluded = (col, row) => {
      const cellLeft = col * CELL_SIZE;
      const cellTop = row * CELL_SIZE;
      const cellRight = cellLeft + CELL_SIZE;
      const cellBottom = cellTop + CELL_SIZE;

      for (let i = 0; i < exclusionRects.length; i++) {
        const r = exclusionRects[i];
        if (
          cellLeft < r.left + r.width &&
          cellRight > r.left &&
          cellTop < r.top + r.height &&
          cellBottom > r.top
        ) {
          return true;
        }
      }
      return false;
    };

    const handleResize = () => {
      dpr = window.devicePixelRatio || 1;
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateExclusionRects();
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const resizeObserver =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(handleResize) : null;
    resizeObserver?.observe(section);

    let lastPointerX = -1000;
    let lastPointerY = -1000;

    const handlePointerMove = (e) => {
      if ('pointerType' in e && e.pointerType === 'touch') return;

      const rect = section.getBoundingClientRect();
      const pointerX = e.clientX - rect.left;
      const pointerY = e.clientY - rect.top;

      const dist = Math.hypot(pointerX - lastPointerX, pointerY - lastPointerY);
      if (dist < 4) return;

      lastPointerX = pointerX;
      lastPointerY = pointerY;

      updateExclusionRects();

      const centerCol = Math.floor(pointerX / CELL_SIZE);
      const centerRow = Math.floor(pointerY / CELL_SIZE);
      const maxColDist = Math.ceil(ACTIVATION_RADIUS / CELL_SIZE);
      const maxRowDist = Math.ceil(ACTIVATION_RADIUS / CELL_SIZE);

      const now = performance.now();

      for (let dc = -maxColDist; dc <= maxColDist; dc++) {
        for (let dr = -maxRowDist; dr <= maxRowDist; dr++) {
          const col = centerCol + dc;
          const row = centerRow + dr;

          // Only activate complete 32x32 squares (never clipped sliver cells at edges)
          if (
            col < 0 ||
            row < 0 ||
            (col + 1) * CELL_SIZE > width ||
            (row + 1) * CELL_SIZE > height
          ) {
            continue;
          }

          const cellCenterX = col * CELL_SIZE + CELL_SIZE / 2;
          const cellCenterY = row * CELL_SIZE + CELL_SIZE / 2;
          const cellDist = Math.hypot(pointerX - cellCenterX, pointerY - cellCenterY);

          if (cellDist > ACTIVATION_RADIUS) continue;

          const key = `${col},${row}`;
          if (activeCells.has(key)) continue;

          if (isCellExcluded(col, row)) continue;

          const prob = (1 - cellDist / ACTIVATION_RADIUS) * 0.52;
          if (Math.random() > prob) continue;

          const color = BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];
          const delay = isReducedMotion ? 0 : Math.random() * 75;
          const duration = isReducedMotion ? 1200 : 700 + Math.random() * 400;
          const maxOpacity = 0.3 + Math.random() * 0.16;

          activeCells.set(key, {
            col,
            row,
            color,
            delay,
            startTime: now,
            duration,
            maxOpacity,
          });
        }
      }
    };

    section.addEventListener('pointermove', handlePointerMove);
    section.addEventListener('mousemove', handlePointerMove);

    const render = (time) => {
      if (activeCells.size > 0) {
        ctx.clearRect(0, 0, width, height);

        for (const [key, cell] of activeCells.entries()) {
          const elapsed = time - (cell.startTime + cell.delay);
          if (elapsed < 0) continue;

          if (elapsed > cell.duration) {
            activeCells.delete(key);
            continue;
          }

          const progress = elapsed / cell.duration;
          let alpha;
          if (progress < 0.15) {
            alpha = (progress / 0.15) * cell.maxOpacity;
          } else {
            alpha = (1 - (progress - 0.15) / 0.85) * cell.maxOpacity;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
          ctx.fillStyle = cell.color;

          const x = cell.col * CELL_SIZE + 1;
          const y = cell.row * CELL_SIZE + 1;
          const size = CELL_SIZE - 2;

          ctx.fillRect(x, y, size, size);
          ctx.restore();
        }
      } else {
        ctx.clearRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      section.removeEventListener('pointermove', handlePointerMove);
      section.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0px,black_20px,black_calc(100%-32px),transparent_100%)]"
    >
      <div className="absolute inset-0 [background-size:32px_32px] [background-image:linear-gradient(to_right,rgba(0,0,0,0.038)_1px,transparent_1px),linear-gradient(to_bottom,rgba(0,0,0,0.038)_1px,transparent_1px)]" />
      <canvas ref={canvasRef} className="relative block w-full h-full" />
    </div>
  );
}

export default HeroPixelCanvas;
