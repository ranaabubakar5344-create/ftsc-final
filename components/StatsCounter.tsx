"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Stat = {
  label: string;
  value: string; // e.g. "50+", "10,000+"
};

function parseNumber(value: string) {
  // "10,000+" -> 10000, suffix "+"
  const suffix = value.trim().endsWith("+") ? "+" : "";
  const num = Number(value.replace(/[^\d]/g, "")); // keep digits only
  return { num: Number.isFinite(num) ? num : 0, suffix };
}

function formatNumber(n: number) {
  return n.toLocaleString(); // 10000 -> "10,000"
}

export default function StatsCounter({ stats }: { stats: Stat[] }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);
  const [counts, setCounts] = useState<number[]>(() => stats.map(() => 0));

  const targets = useMemo(() => stats.map((s) => parseNumber(s.value)), [stats]);

  // Start counting when section enters viewport
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Count-up animation
  useEffect(() => {
    if (!started) return;

    const duration = 2000; 
    const startTime = performance.now();

    const animate = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);

      setCounts(targets.map((tg) => Math.round(tg.num * eased)));

      if (t < 1) requestAnimationFrame(animate);
      else setCounts(targets.map((tg) => tg.num));
    };

    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [started, targets]);

  return (
    <section ref={ref} className="mx-auto max-w-7xl px-6 py-14">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s, idx) => {
          const { suffix } = targets[idx];
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              <p className="text-3xl font-extrabold text-[#b5002a]">
                {formatNumber(counts[idx])}
                {suffix}
              </p>
              <p className="mt-2 text-sm text-gray-600">{s.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
