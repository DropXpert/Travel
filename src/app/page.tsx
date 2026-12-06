import { ArrowDown, ArrowRight, Camera, Compass, Footprints, MapPin, ShieldCheck, UserRound, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import { DM_Sans, Fraunces, Kalam } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { photos, tripListings } from "@/data/trip-listings";
import { authHref } from "@/navigation/auth";
import { DestinationMap, type MapDestination } from "./_home/destination-map";
import { HeroParallax, HowTrail, LandingEffects, MobileMenu } from "./_home/landscape";
import { SiteBrand } from "./_shared/brand";
import { DialogButton } from "./_shared/dialog-button";
import { PhotoCredits } from "./_shared/photo-credits";
import { siteOpenGraph } from "./_shared/public-metadata";
import site from "./_shared/site.module.css";
import styles from "./landing.module.css";

// AI-generated photos used on the landing page only.
const aiPhotoBySrc: Record<string, { src: string; alt?: string }> = {
  [photos.coorg.src]: { src: "/ai/coorg.webp" },
  [photos.vagamon.src]: { src: "/ai/vagamon.webp" },
  [photos.harishchandragad.src]: { src: "/ai/harishchandragad.webp" },
  [photos.rishikesh.src]: { src: "/ai/rishikesh.webp" },
  [photos.udaipur.src]: { src: "/ai/udaipur.webp" },
  [photos.nandiHills.src]: { src: "/ai/nandi-hills.webp" },
  [photos.people.src]: { src: "/ai/people.webp", alt: "Friends laughing together on a hillside trail with backpacks" },
  [photos.hero.src]: { src: "/ai/plan-together.webp", alt: "Friends planning a route over a paper map with chai" },
};
const ai = <T extends { src: string; alt: string }>(photo: T): T => ({ ...photo, ...aiPhotoBySrc[photo.src] });

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap", axes: ["SOFT", "opsz"] });
const script = Kalam({ subsets: ["latin"], variable: "--font-script", display: "swap", weight: ["700"] });
const sans = DM_Sans({ subsets: ["latin"], variable: "--font-body", display: "swap", weight: ["400", "600", "700"] });

const forest = "/brand/forest-trail.webp";
const featured = new Set(["nandi-hills-morning-hike", "vagamon-slow-weekend", "lake-pichola-weekend", "guided-harishchandragad-trek"]);
const destinations = tripListings.filter(({ trip }) => featured.has(trip.slug));
const mapItems: MapDestination[] = [...destinations, ...tripListings.filter(({ trip }) => !featured.has(trip.slug))].reduce<MapDestination[]>((all, { trip, photo }) => {
  const found = all.find((d) => d.destination === trip.destination);
  if (found) { found.trips.push({ slug: trip.slug, title: trip.title }); return all; }
  const [place, region] = trip.destination.split(", ");
  return [...all, { destination: trip.destination, place, region, photo: ai(photo), trips: [{ slug: trip.slug, title: trip.title }] }];
}, []);

const routeSteps = [
  { title: "Pick a place", text: "Find hikes, road trips and weekends that fit your dates and your pace.", photo: ai(photos.coorg), icon: Compass },
  { title: "Meet your crew", text: "Read the host’s plan, introduce yourself and request to join.", photo: ai(photos.people), icon: UsersRound },
  { title: "Make the plan together", text: "Once you’re accepted, agree on the route and meeting point in your trip space. Have your own idea? Create a trip and host it.", photo: ai(photos.hero), icon: MapPin },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...siteOpenGraph, url: "/", images: [{ url: forest, alt: "Misty Himalayan forest trail" }] },
};

/** Organic edge between two landscape bands; colour comes from the next band. */
function Ridge({ variant = "hills" }: { variant?: "hills" | "peaks" | "pines" }) {
  const d = {
    hills: "M0 80 C180 20 320 70 520 40 S900 0 1100 50 S1400 30 1600 60 L1600 120 L0 120 Z",
    peaks: "M0 100 L140 60 L230 80 L380 20 L500 70 L640 35 L760 85 L900 30 L1040 75 L1180 40 L1320 80 L1460 45 L1600 70 L1600 120 L0 120 Z",
    pines: "M0 90 L40 90 L60 50 L80 90 L140 90 L165 40 L190 90 L330 88 L350 55 L370 88 L560 92 L590 35 L620 92 L800 86 L820 58 L840 86 L1040 90 L1070 30 L1100 90 L1270 88 L1290 52 L1310 88 L1470 90 L1500 42 L1530 90 L1600 90 L1600 120 L0 120 Z",
  }[variant];
  return (
    <svg className={styles.ridge} viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function LandingPage() {
  return (
    <div className={`${styles.landing} ${serif.variable} ${sans.variable} ${script.variable}`} data-landing>
      <a className={site.skipLink} href="#landing-main">Skip to content</a>
      <div className={styles.frame}>
        <header className={styles.header}>
          <div className={styles.container + " " + styles.headerInner}>
            <SiteBrand href="/" />
            <nav aria-label="Website navigation">
              <a href="#how-it-works">How it works</a>
              <a href="#destinations">Destinations</a>
            </nav>
            <Link href="/app" className={styles.open}>Open app <ArrowRight size={16} aria-hidden="true" /></Link>
            <MobileMenu />
          </div>
        </header>

        <main id="landing-main" tabIndex={-1}>
          <section className={styles.hero} aria-labelledby="hero-title">
            <HeroParallax className={styles.heroScene}>
              <Image className={styles.heroImage} src="/hero-img-1.webp" alt="" fill preload sizes="(max-width: 900px) 220vw, 100vw" />
            </HeroParallax>
            <div className={styles.heroGrid}>
              <div className={styles.heroInner}>
                <p className={styles.eyebrow}>Community travel across India</p>
                <h1 id="hero-title">Find your people.<br /><span>Share the adventure.</span></h1>
                <p>Plan a sunrise hike, a road trip or a weekend away with people who want to go too.</p>
                <div className={styles.actions}>
                  <Link href="/app" className={site.buttonPrimary}>Explore trips <ArrowRight size={18} aria-hidden="true" /></Link>
                  <a href="#how-it-works" className={site.buttonOnDark}>How it works <ArrowDown size={16} aria-hidden="true" /></a>
                </div>
              </div>
              <div className={styles.polaroids} aria-hidden="true">
                <figure><Image src={ai(photos.nandiHills).src} alt="" fill sizes="10rem" /></figure>
                <figure><Image src={ai(photos.vagamon).src} alt="" fill sizes="10rem" /></figure>
                <figure><Image src={ai(photos.people).src} alt="" fill sizes="10rem" /></figure>
                <svg className={styles.pinTrail} viewBox="0 0 200 90" fill="none">
                  <path d="M4 84 C20 70 30 56 48 60 S90 82 120 70 S160 62 174 52" />
                  <path className={styles.pin} d="M176 30 c-7 0-12 5-12 11 0 8 12 19 12 19 s12-11 12-19 c0-6-5-11-12-11z M176 37 a4 4 0 1 1 0 8 a4 4 0 1 1 0-8" />
                </svg>
              </div>
            </div>
            <svg className={styles.heroEdge} viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 60 C220 20 420 110 700 80 S1150 10 1600 70 L1600 120 L0 120 Z" />
              <g className={styles.edgeArt}>
                <path d="M40 112 L56 76 L72 112 M62 112 L80 66 L98 112 M90 112 L104 84 L118 112" />
                <path d="M1440 108 L1490 70 L1515 88 L1545 60 L1590 108 M1480 78 L1490 70 L1498 80" />
              </g>
            </svg>
            <a href="#audience-title" className={styles.scrollCue} aria-label="Scroll down"><ArrowDown size={18} aria-hidden="true" /></a>
          </section>

          <div className={styles.valley}>
            <section className={styles.company} aria-labelledby="audience-title">
              <Image className={styles.companyBg} src="/ai/good-company-collage.webp" alt="" width={1180} height={766} unoptimized />
              <div className={styles.companyInner}>
                <div className={styles.companyBody}>
                  <div className={styles.companyHead} data-reveal>
                    <h2 id="audience-title">Good company for the way you travel</h2>
                    <p>Free to explore, free to host, free to join.</p>
                  </div>
                  <ul className={styles.companyCards} data-reveal>
                    <li><Link href="/app?traveller=solo">
                      <span className={styles.companyIcon}><UserRound size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className={styles.companyText}><strong>Solo travellers</strong><span>Find someone to go with</span></span>
                    </Link></li>
                    <li><Link href="/app?traveller=couple">
                      <span className={styles.companyIcon}><Footprints size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className={styles.companyText}><strong>Couples</strong><span>Find a trip for two</span></span>
                    </Link></li>
                    <li><Link href="/app?traveller=family">
                      <span className={styles.companyIcon}><UsersRound size={22} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className={styles.companyText}><strong>Families</strong><span>Find plans for all ages</span></span>
                    </Link></li>
                  </ul>
                </div>
              </div>
            </section>
          </div>

          <div className={styles.howWrap}>
            <section id="how-it-works" className={styles.how} aria-labelledby="journey-title">
              <Image className={styles.howBg} src="/how-it-works.webp" alt="" fill unoptimized />
              <div className={styles.howInner}>
                <div className={styles.howHead} data-reveal>
                  <p className={styles.eyebrow}>How it works</p>
                  <h2 id="journey-title">From a plan to a trip together</h2>
                </div>
                <HowTrail>
                <ol className={styles.howSteps}>
                  {routeSteps.map(({ title, text, photo, icon: Icon }, i) => (
                    <li key={title} className={styles.howStep} data-reveal style={{ "--i": i } as React.CSSProperties}>
                      <div className={styles.howCopy}>
                        <div className={styles.howMeta} aria-hidden="true">
                          <span className={styles.howNum}>{String(i + 1).padStart(2, "0")}</span>
                          <Icon size={30} strokeWidth={1.4} />
                        </div>
                        <h3>{title}</h3>
                        <p>{text}</p>
                      </div>
                      <figure className={styles.howPhoto}>
                        <Image fill src={photo.src} alt={photo.alt} sizes="(min-width: 900px) 420px, 85vw" />
                      </figure>
                    </li>
                  ))}
                </ol>
                </HowTrail>
              </div>
            </section>
          </div>

          <div className={styles.lake}>
            <Ridge variant="hills" />
            <section id="destinations" className={styles.destinations + " " + styles.container} aria-labelledby="destinations-title">
              <div className={styles.sectionHead} data-reveal>
                <h2 id="destinations-title">Somewhere worth sharing</h2>
                <p>Pick a place to see trips headed there.</p>
              </div>
              <div data-reveal>
                <DestinationMap items={mapItems} />
              </div>
            </section>
          </div>

          <section className={styles.finalCall} aria-labelledby="start-title">
            <Image className={styles.finalBg} src="/footer.webp" alt="" fill unoptimized />
            <h2 id="start-title" data-reveal>Where are we going?</h2>
            <div className={styles.actions} data-reveal>
              <Link href="/app" className={site.buttonPrimary}>Open Share Yarana <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href={authHref("signup", "/app")} className={site.buttonOnDark}>Sign up</Link>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.container + " " + styles.footerInner}>
            <SiteBrand href="/" />
            <nav aria-label="Website footer">
              <Link href="/verification"><ShieldCheck size={20} strokeWidth={1.6} aria-hidden="true" />Travel safety</Link>
              <DialogButton dialogId="photo-credits" className={site.buttonText}><Camera size={20} strokeWidth={1.6} aria-hidden="true" />Photo credits</DialogButton>
            </nav>
          </div>
        </footer>
      </div>
      <PhotoCredits forestHero />
      <LandingEffects />
    </div>
  );
}
