import { useEffect, useRef, useState } from "react";

// Reads design tokens off the document so canvas painting matches the theme.
function readToken(name, fallback) {
  if (typeof window === "undefined") return fallback;
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

// Cubic ease-out for gentle deceleration.
function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}

const DURATION = 3500;

/**
 * Renders `text`, then dissolves it into drifting ash particles over ~3.5s.
 * Falls back to a slow opacity fade when prefers-reduced-motion is set.
 * Calls onDone() once the effect completes.
 */
export default function DissolveAnimation({ text, onDone }) {
  const measureRef = useRef(null);
  const canvasRef = useRef(null);
  const rafRef = useRef(0);
  const doneRef = useRef(false);
  const [phase, setPhase] = useState("text"); // "text" -> "burning"
  const reduced = useRef(prefersReducedMotion());

  // Stable callback so the effect doesn't restart if the parent re-renders.
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDoneRef.current?.();
  };

  // Reduced-motion path: a slow opacity fade of the rendered text.
  useEffect(() => {
    if (!reduced.current) return;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / DURATION, 1);
      const node = measureRef.current;
      if (node) node.style.opacity = String(1 - easeOut(t));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        finish();
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  // Full particle path: sample the rendered text, then animate ash.
  useEffect(() => {
    if (reduced.current) return;

    const measure = measureRef.current;
    const canvas = canvasRef.current;
    if (!measure || !canvas) return;

    const rect = measure.getBoundingClientRect();
    const width = Math.max(1, Math.ceil(rect.width));
    const height = Math.max(1, Math.ceil(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      finish();
      return;
    }
    ctx.scale(dpr, dpr);

    const textColor = readToken("--color-text", "#ece4d6");
    const accent = readToken("--color-accent", "#c79a5b");

    // Paint the text once into an offscreen buffer to sample opaque pixels.
    const off = document.createElement("canvas");
    off.width = width * dpr;
    off.height = height * dpr;
    const offCtx = off.getContext("2d");
    offCtx.scale(dpr, dpr);
    offCtx.fillStyle = textColor;
    offCtx.textBaseline = "top";

    const computed = getComputedStyle(measure);
    offCtx.font = `${computed.fontStyle} ${computed.fontWeight} ${computed.fontSize} ${computed.fontFamily}`;
    const fontSize = parseFloat(computed.fontSize) || 18;
    const lineHeight = parseFloat(computed.lineHeight) || fontSize * 1.6;
    const padX = parseFloat(computed.paddingLeft) || 0;
    const padY = parseFloat(computed.paddingTop) || 0;
    const contentWidth = width - padX * 2;

    // Word-wrap to match the visible layout closely enough for sampling.
    const words = (text || "").split(/\s+/).filter(Boolean);
    let line = "";
    let y = padY;
    const drawLine = (str) => {
      offCtx.fillText(str, padX, y);
      y += lineHeight;
    };
    for (const word of words) {
      const test = line ? `${line} ${word}` : word;
      if (offCtx.measureText(test).width > contentWidth && line) {
        drawLine(line);
        line = word;
      } else {
        line = test;
      }
    }
    if (line) drawLine(line);

    // Sample opaque pixels into particles on a sparse grid.
    const image = offCtx.getImageData(0, 0, off.width, off.height).data;
    const step = Math.max(2, Math.round(2 * dpr));
    const particles = [];
    for (let py = 0; py < off.height; py += step) {
      for (let px = 0; px < off.width; px += step) {
        const alpha = image[(py * off.width + px) * 4 + 3];
        if (alpha > 40) {
          const x = px / dpr;
          const y0 = py / dpr;
          // Embers start near the bottom, so dissolve reads as rising ash.
          const delay = (y0 / height) * 600 + Math.random() * 350;
          particles.push({
            x,
            y: y0,
            ox: x,
            oy: y0,
            size: (0.8 + Math.random() * 1.1) * (dpr > 1 ? 1 : 1.2),
            drift: (Math.random() - 0.5) * 26,
            rise: 34 + Math.random() * 60,
            sway: 6 + Math.random() * 14,
            swaySpeed: 0.8 + Math.random() * 1.4,
            phase: Math.random() * Math.PI * 2,
            delay,
            life: 1600 + Math.random() * 1100,
            ember: Math.random() < 0.06,
          });
        }
      }
    }

    if (particles.length === 0) {
      finish();
      return;
    }

    setPhase("burning");

    const accentRgb = hexToRgb(accent);
    const textRgb = hexToRgb(textColor);
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, width, height);

      let anyAlive = false;
      for (const p of particles) {
        const local = elapsed - p.delay;
        if (local < 0) {
          // Not yet released: hold in place, fully opaque.
          anyAlive = true;
          ctx.globalAlpha = 1;
          ctx.fillStyle = `rgb(${textRgb.r}, ${textRgb.g}, ${textRgb.b})`;
          ctx.fillRect(p.ox, p.oy, p.size, p.size);
          continue;
        }
        const t = local / p.life;
        if (t >= 1) continue;
        anyAlive = true;

        const e = easeOut(t);
        const x =
          p.ox + p.drift * e + Math.sin(p.phase + (local / 1000) * p.swaySpeed) * p.sway * e;
        const y = p.oy - p.rise * e * 1.4;
        const alpha = (1 - t) * (1 - t);

        // Most particles cool to the warm text tone; a few glow like embers.
        const rgb = p.ember && t < 0.45 ? accentRgb : textRgb;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`;
        const s = p.size * (1 - t * 0.4);
        ctx.fillRect(x, y, s, s);
      }
      ctx.globalAlpha = 1;

      if (elapsed < DURATION && anyAlive) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, width, height);
        finish();
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [text]);

  return (
    <div className="relative">
      <div
        ref={measureRef}
        className="whitespace-pre-wrap font-serif text-lg leading-relaxed text-text transition-opacity"
        style={{ opacity: phase === "burning" ? 0 : 1 }}
        aria-hidden={phase === "burning"}
      >
        {text}
      </div>
      {!reduced.current && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute left-0 top-0"
          aria-hidden="true"
        />
      )}
    </div>
  );
}

function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  const full =
    clean.length === 3
      ? clean
          .split("")
          .map((c) => c + c)
          .join("")
      : clean;
  const int = parseInt(full, 16);
  if (Number.isNaN(int)) return { r: 236, g: 228, b: 214 };
  return {
    r: (int >> 16) & 255,
    g: (int >> 8) & 255,
    b: int & 255,
  };
}
