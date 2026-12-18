import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BOOKING_URL, COURTSIDE_EMAIL } from "@/lib/constants";
import { NearViewport } from "@/components/near-viewport";
import { Looks } from "./looks";
import styles from "./club.module.css";

const base = "/brands/courtside-kids/clubs/";
const inquiry = (topic: string) =>
  `mailto:${COURTSIDE_EMAIL}?subject=${encodeURIComponent("Courtside Kids | " + topic)}&body=${encodeURIComponent("Hi Buttercup Bebe,\n\nPlease send me " + topic + " for our club.\n\nClub name: \nTarget delivery month: \n")}`;

function NorthwoodMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 544 408" className={styles.northwood}>
      <defs>
        <filter id="northwood-paper" colorInterpolationFilters="sRGB">
          {/* Fade the near-white paper to transparent while keeping the gold highlights. */}
          <feColorMatrix values="1 0 0 0 0
                                 0 1 0 0 0
                                 0 0 1 0 0
                                 -3 -3 -3 0 8.6" />
          <feComposite in2="SourceGraphic" operator="in" />
        </filter>
        <clipPath id="northwood-shield">
          <path d="M206 201H351V303Q351 345 306 345H250Q207 345 207 303Z" />
        </clipPath>
        <image id="northwood-source" href={base + "logos/northwood.png"} width="544" height="408" />
      </defs>
      <use href="#northwood-source" filter="url(#northwood-paper)" />
      <use href="#northwood-source" clipPath="url(#northwood-shield)" />
    </svg>
  );
}

function FeatureIcon({ icon }: { icon: string }) {
  const paths: Record<string, ReactNode> = {
    needle: (
      <>
        <path d="M5 35 30 5c5-6 11 0 5 5Z" />
        <path d="m30 10 2-2M31 9C18-3 7 5 9 13c1 5 6 6 8 12 4 13 16 11 20 5" />
      </>
    ),
    performance: (
      <>
        <path d="M14 4C11 10 3 18 3 24a11 11 0 0 0 21 5M20 13l-6-9M8 24q0 5 5 6" />
        <path d="M17 18h15a4 4 0 1 0-4-4M14 23h20a3 3 0 1 1-3 3" />
      </>
    ),
    sun: (
      <>
        <circle cx="20" cy="20" r="9" />
        <path d="M20 2v5m0 26v5M2 20h5m26 0h5M7 7l4 4m18 18 4 4M7 33l4-4m18-18 4-4" />
      </>
    ),
    care: (
      <>
        <path d="m3 11 5 23h24l5-23M5 18q4-4 8 0t8 0 8 0q3 3 7-1" />
        <path d="M20 3q0 6 6 6-6 0-6 6 0-6-6-6 6 0 6-6Z" />
      </>
    ),
    sets: (
      <>
        <path d="M6 4h4a4 5 0 0 0 8 0h4q-1 8 3 10l-2 6h-8l-2 9H3l2-15q4-2 1-10Z" />
        <path d="M15 20h18l5 16H11Zm-1 4h20m-13 0-2 12m8-12 2 12" />
      </>
    ),
    clubhouse: (
      <>
        <path d="M14 4h12l7 3 5 10-7 3-2-4v20H11V16l-2 4-7-3L7 7Z" />
        <path d="m14 4 6 7-5 4-3-10m14-1-6 7 5 4 3-10m-8 6v10m-9 11h18" />
      </>
    ),
  };
  return (
    <svg className={styles.featureIcon} aria-hidden="true" viewBox="0 0 40 40" fill="none"
      stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {paths[icon]}
    </svg>
  );
}

export const metadata: Metadata = {
  title: "Courtside Kids for Golf & Country Clubs",
  description: "Explore junior golf apparel for your pro shop, book a virtual meeting and review wholesale pricing with Buttercup Bebe.",
  alternates: { canonical: "https://buttercupbebe.net/courtside-kids" },
};

export default function ClubPage() {
  return (
    <article className={styles.club}>
      <section className={styles.hero}>
        <div className={styles.intro}>
          <p className={styles.label}>Courtside Kids &nbsp; / &nbsp; Club wholesale</p>
          <h1>Junior golf,<br /><em>club style.</em></h1>
          <p>Looking for junior apparel for your golf or country club? Join us for a quick video call to see the fabrics, compare fits and ask about wholesale pricing.</p>
          <div className={styles.actions}>
            <Link className={styles.cta} href={BOOKING_URL}>Book a virtual meeting →</Link>
            <a className={styles.link} href="#collection">Browse styles ↓</a>
          </div>
        </div>
        <div className={styles.pair}>
          <Image priority fetchPriority="high" src={base+"editorial/junior-golfer-with-bag.webp"} alt="Junior golfer in a striped polo with his green golf bag" width={1168} height={1436} sizes="(min-width: 900px) min(37vw, 610px), 50vw" />
          <Image priority fetchPriority="high" src={base+"editorial/hero-golf-girl.webp"} alt="Young golfer in the Kelly green stripe set and a white cap" width={1170} height={1541} sizes="(min-width: 900px) min(37vw, 610px), 50vw" />
        </div>
      </section>

      <a className={styles.press} id="golf-digest" href="https://www.golfdigest.com/story/toddler-little-kid-golf-gear" target="_blank" rel="noopener noreferrer">
        <span className={styles.label}>Featured in</span>
        <strong>Golf Digest</strong>
        <span>“The Courtside Kids gear is not only cute, but it’s very functional. These are high-quality pieces that your kids can wear again and again.”</span>
        <span className={styles.link}>Read the feature ↗</span>
      </a>

      <section className={styles.clubMarks} aria-labelledby="club-marks-heading">
        <p id="club-marks-heading" className={styles.label}>Carried by clubs such as</p>
        <div className={styles.markRow}>
          {[
            ["kansas-city", "Kansas City Country Club"],
            ["northwood", "Northwood Club"],
            ["pebble-beach", "Pebble Beach"],
          ].map(([logo, name]) => (
            <span className={styles.clubMark} key={name} title={name}>
              <span className={styles.markArt}>
                {logo === "northwood" ? <NorthwoodMark /> : (
                  <Image src={`/brands/courtside-kids/clubs/logos/${logo}.png`} alt="" width={180} height={135} />
                )}
              </span>
              <span>{logo === "kansas-city" ? "Kansas City CC" : name}</span>
            </span>
          ))}
        </div>
      </section>

      <section className={styles.collection} id="collection">
        <Looks />
        <section id="embroidery" className={styles.features} aria-labelledby="features-heading">
          <h2 id="features-heading">For your <em>pro shop</em></h2>
          <ul>
            {[
              ["Custom club embroidery", "Add your club logo to select styles.", "needle"],
              ["Performance fabric + anti-odor", "Moisture-wicking, four-way stretch comfort for active days.", "performance"],
              ["UPF 50 sun protection", "Added coverage for time spent on the course.", "sun"],
              ["Wrinkle-resistant + easy care", "Machine-washable pieces that stay polished between wears.", "care"],
              ["Coordinating sets", "Pair matching tanks and skorts for golf or tennis.", "sets"],
              ["Course-to-clubhouse style", "Polished performance pieces with a country-club look.", "clubhouse"],
            ].map(([title, detail, icon]) => (
              <li key={title}>
                <FeatureIcon icon={icon} />
                <div><strong>{title}</strong>{detail}</div>
              </li>
            ))}
          </ul>
        </section>
        <div className={styles.invite}>
          <p>Want to see the full line? We’ll show you the styles, colors and sizes on a quick video call.</p>
          <Link className={styles.cta} href={BOOKING_URL}>Book a virtual meeting →</Link>
        </div>
      </section>

      <NearViewport className={styles.life}>
        {[
          ["editorial/junior-golfer-putting.webp", "Junior golfer lining up a putt"],
          ["collection/golf-bag.jpg", "Girl in a yellow dress beside a pink golf bag filled with flowers"],
          ["editorial/junior-golf-swing.webp", "Young golfer swinging on the fairway"],
          ["editorial/girls-golf-practice.webp", "Girl in a green striped set at the practice range"],
        ].map(([file, alt]) => (
          <Image key={file} src={base+file} alt={alt} width={1100} height={1375} sizes="(max-width: 650px) 50vw, 25vw" />
        ))}
      </NearViewport>

      <section className={styles.close}>
        <p className={styles.label}>Buttercup Bebe Showroom</p>
        <h2>Want a closer look?</h2>
        <p>Tell us a little about your junior program and we’ll show you pieces that might work for your shop. No prep needed.</p>
        <div className={styles.actions}>
          <Link className={styles.cta} href={BOOKING_URL}>Book a virtual meeting →</Link>
          <a className={styles.link} href={inquiry("more information about Courtside Kids")}>{COURTSIDE_EMAIL}</a>
        </div>
      </section>
    </article>
  );
}
