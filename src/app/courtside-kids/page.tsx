import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/constants";
import { NearViewport } from "@/components/near-viewport";
import { Looks } from "./looks";
import styles from "./club.module.css";

const base = "/brands/courtside-kids/clubs/";
const inquiry = (topic: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Courtside Kids | " + topic)}&body=${encodeURIComponent("Hi Buttercup Bebe,\n\nPlease send me " + topic + " for our club.\n\nClub name: \nTarget delivery month: \n")}`;

function FeatureIcon({ icon }: { icon: string }) {
  const paths: Record<string, ReactNode> = {
    needle: <><path d="M6 18 18 6" /><path d="m8 16 2 2M14 8l2 2" /><circle cx="17.5" cy="6.5" r="2" /></>,
    performance: <><path d="M4 14c2.2 0 2.2-4 4.5-4s2.2 4 4.5 4 2.2-4 4.5-4" /><path d="M5 19h14" /></>,
    sun: <><circle cx="12" cy="12" r="3.5" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1" /></>,
    care: <><path d="M12 20s-7-4.3-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.7-7 10-7 10Z" /><path d="M9 12h6" /></>,
    sets: <><path d="M5 7h14M5 12h14M5 17h14" /><path d="m8 4-3 3 3 3M16 14l3 3-3 3" /></>,
    clubhouse: <><path d="m4 11 8-7 8 7" /><path d="M6 10v9h12v-9M10 19v-5h4v5" /></>,
  };
  return <span className={styles.featureIcon}><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">{paths[icon]}</svg></span>;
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
          <p>Looking for junior styles for your golf or country club? Join us for a quick video call to see the fabrics, compare fits and ask about wholesale pricing.</p>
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
        <p id="club-marks-heading" className={styles.label}>Carried by clubs and resorts</p>
        <div className={styles.markRow}>
          {[
            ["belle-haven", "Belle Haven Country Club"],
            ["carmel", "Carmel Country Club"],
            ["druid-hills", "Druid Hills Golf Club"],
            ["kansas-city", "The Kansas City Country Club"],
            ["northwood", "Northwood Club"],
            ["pebble-beach", "Pebble Beach"],
            ["spouting-rock", "Spouting Rock Beach Association"],
            ["wanderers", "The Wanderers Club"],
          ].map(([logo, name]) => (
            <span className={styles.clubMark} key={name} title={name}>
              <Image src={`/brands/courtside-kids/clubs/logos/${logo}.png`} alt="" width={140} height={76} />
              <span>{name}</span>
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
          <a className={styles.link} href={inquiry("more information about Courtside Kids")}>{CONTACT_EMAIL}</a>
        </div>
      </section>
    </article>
  );
}
