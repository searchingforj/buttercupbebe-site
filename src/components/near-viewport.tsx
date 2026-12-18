"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

// Native lazy loading can fetch several screens ahead. Keep the reserved
// layout, but wait until the photos are within a short scroll of the viewer.
export function NearViewport({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "360px" });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} className={className}>{ready ? children : <noscript>{children}</noscript>}</div>;
}
