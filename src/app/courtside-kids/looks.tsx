"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./club.module.css";

const looks = [
  ["polo", "Retro Stripe Polo", "Navy"],
  ["skort", "Power Play Skort", "Kelly green stripe"],
  ["layer", "Retro Half-Zip", "Sage"],
  ["dress", "Long Sleeve Club Dress", "Navy"],
  ["print", "Tradition Polo", "Green"],
  ["pleated", "Pleated Skort", "Slate"],
  ["stripe", "QB Stripe Polo", "Sky blue & palm green"],
  ["pink", "Long Sleeve Club Dress", "Dusty pink"],
  ["blade", "Power Play Blade Shirt", "Kelly green"],
  ["navy-dress-pant", "Dress Pant", "Navy"],
  ["floral", "Court Dress", "Fall floral"],
  ["gingham", "Gingham Polo", "Navy"],
  ["khaki-dress-pant", "Dress Pant", "Khaki"],
  ["blue", "Half-Zip", "Sky blue"],
];

export function Looks() {
  const rail = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(true);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = rail.current;
    if (!el || paused || hover) return;
    let last = performance.now();
    let fraction = 0;
    let frame: number;
    function advance(now: number) {
      if (!el) return;
      fraction += Math.min(now - last, 60) * 0.026;
      last = now;
      if (fraction >= 1) {
        const loop = el.children[looks.length].getBoundingClientRect().left - el.children[0].getBoundingClientRect().left;
        el.scrollLeft = (el.scrollLeft + Math.floor(fraction)) % loop;
        fraction %= 1;
      }
      frame = requestAnimationFrame(advance);
    }
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(advance);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [hover, paused]);

  function step(direction: number) {
    const el = rail.current;
    if (!el) return;
    setPaused(true);
    const width = el.children[0].getBoundingClientRect().width;
    const loop = width * looks.length;
    el.scrollLeft = (el.scrollLeft + direction * width + loop) % loop;
  }

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Courtside Kids styles">
      <div className={styles.preview}>
        <h2>A peek at the line</h2>
        <div className={styles.controls}>
          <button type="button" aria-label="Previous style" onClick={() => step(-1)}>←</button>
          <button type="button" aria-label={paused ? "Play slideshow" : "Pause slideshow"} onClick={() => setPaused(!paused)}>
            <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d={paused ? "M4 1L15 8 4 15Z" : "M3 2h3v12H3zM10 2h3v12h-3z"} />
            </svg>
          </button>
          <button type="button" aria-label="Next style" onClick={() => step(1)}>→</button>
        </div>
      </div>
      <div ref={rail} className={styles.rail} tabIndex={0} aria-label="Scroll through sample styles"
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onPointerDown={() => setPaused(true)} onFocus={() => setPaused(true)}
        onWheel={event => { if (event.deltaX) setPaused(true); }}>
        {[...looks, ...looks].map(([id, name, color], index) => (
          <figure key={index} aria-hidden={index >= looks.length}>
            <Image fetchPriority="low" src={`/brands/courtside-kids/clubs/${id === "skort" ? "girls-golf-look" : "collection/" + id}.jpg`}
              width={1024} height={1536} sizes="(max-width: 990px) 158px, 230px" alt="" />
            <figcaption>{name}<small>{color}</small></figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}
