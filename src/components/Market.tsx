import { useEffect, useRef } from 'react';
import { market } from '../content';
import { useLang } from '../lang';
import { prefersReducedMotion } from '../motion';

type Candle = { open: number; close: number; high: number; low: number };
type Packet = { source: number; age: number };

const CANDLE_MS = 2200;
const PACKET_MS = 900;
const PACKET_EVERY_MS = 320;
const STEP = 13;
const BODY = 7;
const MEAN = 82;

// Seeded so the opening chart is the same on every visit.
function seededRandom(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

/** Simulated market: each source sends a data packet, and each arrival moves the live price. */
export function Market() {
  const { t } = useLang();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const still = prefersReducedMotion();
    const random = seededRandom(20);
    const nudge = (from: number, size: number) => from + (random() - 0.5) * size + (MEAN - from) * 0.06;

    const candles: Candle[] = [];
    let price = MEAN;
    for (let i = 0; i < 90; i++) {
      const open = price;
      price = nudge(price, 11);
      candles.push({
        open,
        close: price,
        high: Math.max(open, price) + random() * 2.5,
        low: Math.min(open, price) - random() * 2.5,
      });
    }

    let target = price;
    let age = still ? 0 : CANDLE_MS * 0.5;
    let untilPacket = 0;
    let packets: Packet[] = [];
    const glow = market.sources.map(() => 0);
    let range = { min: 0, max: 0 };

    let width = 0;
    let height = 0;
    let colors = { ink: '', muted: '', rule: '', accent: '', soft: '', up: '', down: '', surface: '' };

    const readColors = () => {
      const css = getComputedStyle(canvas);
      const get = (name: string) => css.getPropertyValue(name).trim();
      colors = {
        ink: get('--ink'), muted: get('--muted'), rule: get('--rule'), accent: get('--accent'),
        soft: get('--accent-soft'), up: get('--ok'), down: get('--down'), surface: get('--surface'),
      };
    };

    const update = (dt: number) => {
      age += dt;
      if (age >= CANDLE_MS) {
        age -= CANDLE_MS;
        candles.push({ open: price, close: price, high: price, low: price });
        candles.shift();
      }

      untilPacket -= dt;
      if (untilPacket <= 0) {
        untilPacket = PACKET_EVERY_MS * (0.6 + random() * 0.8);
        const source = Math.floor(random() * market.sources.length);
        packets.push({ source, age: 0 });
        glow[source] = 1;
      }
      packets.forEach((p) => (p.age += dt));
      if (packets.some((p) => p.age >= PACKET_MS)) {
        packets = packets.filter((p) => p.age < PACKET_MS);
        target = nudge(target, 7);
      }
      glow.forEach((g, i) => (glow[i] = Math.max(0, g - dt / 700)));

      price += (target - price) * (1 - Math.exp(-dt / 130));
      const live = candles[candles.length - 1];
      live.close = price;
      live.high = Math.max(live.high, price);
      live.low = Math.min(live.low, price);
    };

    const draw = (dt: number) => {
      const chartTop = 64;
      const chartBottom = height - 14;
      const axis = 52;
      const liveX = width - axis - 14 - (age / CANDLE_MS) * STEP;

      const visible = candles.slice(-Math.ceil((width - axis) / STEP) - 1);
      const min = Math.min(...visible.map((c) => c.low)) - 1;
      const max = Math.max(...visible.map((c) => c.high)) + 1;
      const ease = range.max === 0 || dt === 0 ? 1 : 1 - Math.exp(-dt / 250);
      range = { min: range.min + (min - range.min) * ease, max: range.max + (max - range.max) * ease };
      const y = (v: number) => chartBottom - ((v - range.min) / (range.max - range.min)) * (chartBottom - chartTop);

      ctx.clearRect(0, 0, width, height);
      ctx.font = '500 11px "IBM Plex Mono", ui-monospace, Menlo, monospace';
      ctx.textBaseline = 'middle';

      // price grid
      ctx.lineWidth = 1;
      const gap = range.max - range.min > 24 ? 10 : 5;
      for (let v = Math.ceil(range.min / gap) * gap; v <= range.max; v += gap) {
        ctx.strokeStyle = colors.rule;
        ctx.beginPath();
        ctx.moveTo(0, y(v));
        ctx.lineTo(width - axis, y(v));
        ctx.stroke();
        if (Math.abs(y(v) - y(price)) > 16) {
          ctx.fillStyle = colors.muted;
          ctx.textAlign = 'right';
          ctx.fillText(String(v), width - 12, y(v));
        }
      }

      // candles
      visible.forEach((c, i) => {
        const x = liveX - (visible.length - 1 - i) * STEP;
        if (x < BODY) return;
        ctx.globalAlpha = Math.min(1, x / 90);
        ctx.strokeStyle = ctx.fillStyle = c.close >= c.open ? colors.up : colors.down;
        ctx.beginPath();
        ctx.moveTo(x, y(c.high));
        ctx.lineTo(x, y(c.low));
        ctx.stroke();
        const top = y(Math.max(c.open, c.close));
        ctx.fillRect(x - BODY / 2, top, BODY, Math.max(1.5, y(Math.min(c.open, c.close)) - top));
      });
      ctx.globalAlpha = 1;

      // live price
      const py = y(price);
      ctx.strokeStyle = ctx.fillStyle = colors.accent;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(0, py);
      ctx.lineTo(width - axis, py);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.roundRect(width - axis, py - 11, axis - 6, 22, 5);
      ctx.fill();
      ctx.fillStyle = colors.surface;
      ctx.textAlign = 'center';
      ctx.fillText(price.toFixed(1), width - axis / 2 - 3, py + 0.5);

      // sources, spread across the top
      const widths = market.sources.map((s) => ctx.measureText(s).width + 14);
      const space = (width - 28 - widths.reduce((a, b) => a + b, 0)) / (widths.length - 1);
      let left = 14;
      const centers = widths.map((w, i) => {
        ctx.fillStyle = colors.soft;
        ctx.beginPath();
        ctx.roundRect(left, 14, w, 24, 6);
        ctx.fill();
        ctx.globalAlpha = glow[i];
        ctx.fillStyle = colors.accent;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.fillStyle = glow[i] > 0.5 ? colors.surface : colors.accent;
        ctx.fillText(market.sources[i], left + w / 2, 26.5);
        left += w + space;
        return left - space - w / 2;
      });

      // packets travel from their source to the live candle
      for (const p of packets) {
        const x0 = centers[p.source];
        const at = (k: number) => {
          const u = 1 - k;
          return [
            u ** 3 * x0 + 3 * u * u * k * x0 + 3 * u * k * k * (liveX - 30) + k ** 3 * liveX,
            u ** 3 * 38 + 3 * u * u * k * (38 + (py - 38) * 0.7) + 3 * u * k * k * py + k ** 3 * py,
          ] as const;
        };
        const k = (p.age / PACKET_MS) ** 1.4;
        for (let trail = 8; trail >= 0; trail--) {
          const [x, cy] = at(Math.max(0, k - trail * 0.022));
          ctx.globalAlpha = trail === 0 ? 1 : 0.4 * (1 - trail / 9);
          ctx.fillStyle = colors.accent;
          ctx.beginPath();
          ctx.arc(x, cy, trail === 0 ? 3.5 : 2.5 - trail * 0.15, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(0);
    };

    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      update(dt);
      draw(dt);
      frame = requestAnimationFrame(tick);
    };

    const repaint = () => {
      readColors();
      draw(0);
    };
    readColors();
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);
    document.fonts.ready.then(repaint);
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    dark.addEventListener('change', repaint);

    // Only runs while on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting || still) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    visibility.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      visibility.disconnect();
      dark.removeEventListener('change', repaint);
    };
  }, []);

  return (
    <figure className="market">
      <canvas ref={ref} role="img" aria-label={t(market.label)} />
      <figcaption>{t(market.caption)}</figcaption>
    </figure>
  );
}
