"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./collection.module.css";

/* Smoke behind Jupitor, a sea breeze behind Pluto. Both move only while on screen. */
export default function Atmosphere({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      el.dataset.live = String(entry.isIntersecting);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.atmosphere}>
      <div className={styles.smoke} aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <svg key={i} viewBox="0 0 60 300" preserveAspectRatio="none">
            <path d="M30 300C4 255 56 225 30 180S6 105 34 70 40 22 26 0" />
          </svg>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <b key={i} />
        ))}
      </div>
      <div className={styles.breeze} aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <svg key={i} viewBox="0 0 300 40" preserveAspectRatio="none">
            <path d="M0 24C40 4 80 4 130 20S230 38 300 14" />
          </svg>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <i key={i} />
        ))}
      </div>
      {children}
    </div>
  );
}
