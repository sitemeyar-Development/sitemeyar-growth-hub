import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { v: 120, suffix: "+", label: "Businesses Served" },
  { v: 250, suffix: "+", label: "Projects Completed" },
  { v: 18, suffix: "+", label: "Industries Worked With" },
  { v: 12, suffix: "+", label: "Countries Served" },
];

function Counter({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.floor(v).toLocaleString());
  useEffect(() => {
    if (inView) {
      const c = animate(mv, to, { duration: 1.5, ease: "easeOut" });
      return c.stop;
    }
  }, [inView, mv, to]);
  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  );
}

export function TrustStrip() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-7xl container-px py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center md:text-left">
            <p className="text-3xl md:text-4xl font-bold text-gradient">
              <Counter to={s.v} suffix={s.suffix} />
            </p>
            <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
