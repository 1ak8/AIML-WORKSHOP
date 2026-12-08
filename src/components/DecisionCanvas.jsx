import { useEffect, useRef, useState } from "react";

const CLASSES = [
  { id: "a", label: "Class A", color: "#FF5B35", fill: "rgba(255, 91, 53, 0.17)" },
  { id: "b", label: "Class B", color: "#1E3BE0", fill: "rgba(30, 59, 224, 0.15)" },
];

const SEED = [
  { x: 0.2, y: 0.26, c: "a" },
  { x: 0.3, y: 0.16, c: "a" },
  { x: 0.14, y: 0.4, c: "a" },
  { x: 0.33, y: 0.33, c: "a" },
  { x: 0.24, y: 0.44, c: "a" },
  { x: 0.42, y: 0.2, c: "a" },
  { x: 0.72, y: 0.68, c: "b" },
  { x: 0.82, y: 0.56, c: "b" },
  { x: 0.64, y: 0.8, c: "b" },
  { x: 0.85, y: 0.78, c: "b" },
  { x: 0.6, y: 0.62, c: "b" },
  { x: 0.76, y: 0.86, c: "b" },
  { x: 0.5, y: 0.5, c: "b" },
];

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

function nearestClass(px, py, points, width, height) {
  let best = null;
  let bestDistance = Infinity;

  for (const point of points) {
    const dx = point.x * width - px;
    const dy = point.y * height - py;
    const distance = dx * dx + dy * dy;
    if (distance < bestDistance) {
      bestDistance = distance;
      best = point.c;
    }
  }

  return best;
}

export default function DecisionCanvas() {
  const canvasRef = useRef(null);
  const holderRef = useRef(null);
  const [points, setPoints] = useState(SEED);
  const [active, setActive] = useState("a");
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });

    observer.observe(holder);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || size.width === 0 || size.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = size.width;
    const height = size.height;

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);

    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);

    // Background dot grid
    ctx.fillStyle = "rgba(15, 26, 43, 0.13)";
    for (let x = 20; x < width; x += 24) {
      for (let y = 20; y < height; y += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Decision boundary — one small square per grid cell
    const step = 6;
    for (let x = 0; x < width; x += step) {
      for (let y = 0; y < height; y += step) {
        const cls = nearestClass(x + step / 2, y + step / 2, points, width, height);
        if (!cls) continue;
        const palette = CLASSES.find((c) => c.id === cls);
        ctx.fillStyle = palette.fill;
        ctx.fillRect(x, y, step, step);
      }
    }

    // Points
    for (const point of points) {
      const palette = CLASSES.find((c) => c.id === point.c);
      ctx.beginPath();
      ctx.arc(point.x * width, point.y * height, 5.4, 0, Math.PI * 2);
      ctx.fillStyle = palette.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#FAF7ED";
      ctx.stroke();
    }
  }, [points, size]);

  function addPoint(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = clamp((event.clientX - rect.left) / rect.width, 0.02, 0.98);
    const y = clamp((event.clientY - rect.top) / rect.height, 0.03, 0.97);
    setPoints((previous) => [...previous.slice(-39), { x, y, c: active }]);
  }

  function addKeyboardPoint(event) {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    setPoints((previous) => [
      ...previous.slice(-39),
      { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.7, c: active },
    ]);
  }

  return (
    <div className="overflow-hidden rounded-[20px] border-[1.5px] border-ink bg-surface hard-edge">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div className="min-w-0">
          <h2 className="font-display text-lg font-semibold tracking-tight">Teach the machine</h2>
          <p className="mt-0.5 text-[13px] text-ink-soft">Click anywhere on the plot to drop a point.</p>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-ink/20 bg-paper px-2.5 py-1 text-[11px] font-medium text-ink-soft">
          Live demo
        </span>
      </div>

      <div
        ref={holderRef}
        className="relative aspect-[5/4] w-full cursor-crosshair bg-[#F6F1E5] lg:aspect-[16/11] xl:aspect-[16/9]"
        onPointerDown={addPoint}
        onKeyDown={addKeyboardPoint}
        tabIndex={0}
        role="application"
        aria-label="Interactive plot. Click to add points of the selected class, or press Enter to add one, and watch the decision boundary change."
      >
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden="true" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4">
        <div className="flex items-center gap-1.5" role="group" aria-label="Point class">
          {CLASSES.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(item.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-medium transition ${
                  isActive
                    ? "border-ink bg-paper text-ink"
                    : "border-transparent bg-transparent text-ink-soft hover:border-ink/20"
                }`}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setPoints(SEED)}
          className="text-[13px] font-medium text-ink-soft underline decoration-ink/30 underline-offset-4 transition hover:text-ink"
        >
          Reset plot
        </button>
      </div>

      <p className="border-t border-line bg-paper/60 px-5 py-3 text-[12px] leading-relaxed text-ink-soft">
        A nearest-neighbour classifier redraws the shaded boundary every time you add a point. That
        is learning — just much simpler than a neural network.
      </p>
    </div>
  );
}
