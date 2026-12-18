import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { BOOKING_URL, CONTACT_EMAIL } from "@/lib/constants";
import { NearViewport } from "@/components/near-viewport";
import { Looks } from "./looks";
import styles from "./club.module.css";

const press = "https://www.golfdigest.com/story/toddler-little-kid-golf-gear";
const base = "/brands/courtside-kids/clubs/";
const inquiry = (topic: string) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Courtside Kids | " + topic)}&body=${encodeURIComponent("Hi Buttercup Bebe,\n\nPlease send me " + topic + " for our club.\n\nClub name: \nTarget delivery month: \n")}`;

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

      <a className={styles.press} id="golf-digest" href={press} target="_blank" rel="noopener noreferrer">
        <span className={styles.label}>Featured in</span>
        <strong>Golf Digest</strong>
        <span>One of “7 great products for youth golfers”</span>
        <span className={styles.link}>Read the feature ↗</span>
      </a>

      <section className={styles.clubMarks} aria-labelledby="club-marks-heading">
        <p id="club-marks-heading" className={styles.label}>Carried by clubs and resorts</p>
        <div className={styles.markRow}>
          {[
            ["pebble-beach", "Pebble Beach"],
            ["belle-haven", "Belle Haven Country Club"],
            ["carmel", "Carmel Country Club"],
            ["druid-hills", "Druid Hills Golf Club"],
            ["northwood", "Northwood Club"],
            ["spouting-rock", "Spouting Rock Beach Association"],
            ["kansas-city", "The Kansas City Country Club"],
            ["wanderers", "The Wanderers Club"],
            ["wianno", "Wianno Club"],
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
              ["Custom club embroidery", "Add your club logo to select styles."],
              ["Performance fabric + anti-odor", "Moisture-wicking, four-way stretch comfort for active days."],
              ["UPF 50 sun protection", "Added coverage for time spent on the course."],
              ["Wrinkle-resistant + easy care", "Machine-washable pieces that stay polished between wears."],
              ["Coordinating sets", "Pair matching tanks and skorts for golf or tennis."],
              ["Course-to-clubhouse style", "Polished performance pieces with a country-club look."],
            ].map(([title, detail]) => (
              <li key={title}>
                <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none">
                  <circle cx="12" cy="12" r="11" fill="currentColor" />
                  <path d="m7 12 3.25 3.25L17 8.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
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
