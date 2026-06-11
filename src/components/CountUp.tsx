import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  /** The display value, e.g. "250+", "90%", "₹6.5L", "5,000+" */
  value: string;
  /** Animation duration in ms */
  durationMs?: number;
  className?: string;
}

/**
 * Animates a numeric stat from 0 up to its target, preserving any
 * prefix (₹), suffix (+, %, L, " Days") and comma / decimal formatting.
 * Starts when the element scrolls into view (once).
 */
export default function CountUp({ value, durationMs = 1600, className }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState("0");

  // Parse "₹6.5L" → prefix "₹", number 6.5, suffix "L"
  const match = value.match(/^([^\d]*)([\d.,]+)(.*)$/);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // If the value has no number, just show it as-is.
    if (!match) {
      setDisplay(value);
      return;
    }

    const [, prefix, numStr, suffix] = match;
    const hasComma = numStr.includes(",");
    const clean = numStr.replace(/,/g, "");
    const decimals = clean.includes(".") ? clean.split(".")[1].length : 0;
    const target = parseFloat(clean);

    const format = (n: number) => {
      const num = hasComma
        ? n.toLocaleString("en-IN", {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          })
        : n.toFixed(decimals);
      return `${prefix}${num}${suffix}`;
    };

    // show the starting frame immediately
    setDisplay(format(0));

    let raf = 0;
    let started = false;

    const run = () => {
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / durationMs, 1);
        const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
        setDisplay(format(target * eased));
        if (t < 1) raf = requestAnimationFrame(tick);
        else setDisplay(format(target));
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            run();
          }
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, durationMs]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
