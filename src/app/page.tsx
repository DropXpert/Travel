import { ArrowDown, ArrowRight, Compass, Footprints, MapPin, Mountain, UserRound, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { photos, tripListings } from "@/data/trip-listings";
import { authHref } from "@/navigation/auth";
import { SiteBrand } from "./_shared/brand";
import { DialogButton } from "./_shared/dialog-button";
import { PhotoCredits } from "./_shared/photo-credits";
import { siteOpenGraph } from "./_shared/public-metadata";
import site from "./_shared/site.module.css";
import styles from "./landing.module.css";

const forest = "/brand/forest-trail.webp";
const featured = new Set(["nandi-hills-morning-hike", "vagamon-slow-weekend", "lake-pichola-weekend", "guided-harishchandragad-trek"]);
const destinations = tripListings.filter(({ trip }) => featured.has(trip.slug));

const routeSteps = [
  { title: "Pick a place", text: "Find hikes, road trips and weekends that fit your dates and your pace.", photo: photos.coorg, icon: Compass },
  { title: "Meet your crew", text: "Read the host’s plan, introduce yourself and request to join.", photo: photos.people, icon: UsersRound },
  { title: "Make the plan together", text: "Once you’re accepted, agree on the route and meeting point in your trip space. Have your own idea? Create a trip and host it.", photo: photos.hero, icon: MapPin },
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...siteOpenGraph, url: "/", images: [{ url: forest, alt: "Misty Himalayan forest trail" }] },
};

export default function LandingPage() {
  return (
    <div className={styles.landing}>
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
          </div>
        </header>

        <main id="landing-main" tabIndex={-1}>
          <section className={styles.hero} aria-labelledby="hero-title">
            <Image className={styles.heroImage} src={forest} alt="" fill preload sizes="(min-width: 1440px) 1344px, 100vw" />
            <div className={styles.heroInner}>
              <p className={styles.eyebrow}>Community travel across India</p>
              <h1 id="hero-title">Find your people.<br /><span>Share the adventure.</span></h1>
              <p>Plan a sunrise hike, a road trip or a weekend away with people who want to go too.</p>
              <div className={styles.actions}>
                <Link href="/app" className={site.buttonPrimary}>Explore trips <ArrowRight size={18} aria-hidden="true" /></Link>
                <a href="#how-it-works" className={site.buttonOnDark}>How it works <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
            </div>
          </section>

          <section className={styles.audience + " " + styles.container} aria-labelledby="audience-title">
            <div className={styles.sectionHead}>
              <h2 id="audience-title">Good company for the way you travel</h2>
              <p>Free to explore, free to host, free to join.</p>
            </div>
            <ul className={styles.travellers}>
              <li><Link href="/app?traveller=solo"><UserRound size={24} aria-hidden="true" /><strong>Solo travellers</strong><span>Find someone to go with</span></Link></li>
              <li><Link href="/app?traveller=couple"><Footprints size={24} aria-hidden="true" /><strong>Couples</strong><span>Find a trip for two</span></Link></li>
              <li><Link href="/app?traveller=family"><UsersRound size={24} aria-hidden="true" /><strong>Families</strong><span>Find plans for all ages</span></Link></li>
            </ul>
          </section>

          <section id="how-it-works" className={styles.journey + " " + styles.container} aria-labelledby="journey-title">
            <div className={styles.sectionHead}>
              <p className={styles.eyebrow}>How it works</p>
              <h2 id="journey-title">From a plan to a trip together</h2>
            </div>
            <ol className={styles.trail}>
              {routeSteps.map(({ title, text, photo, icon: Icon }) => (
                <li key={title} className={styles.step}>
                  <div className={styles.stepCopy}>
                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className={styles.stepPhoto}>
                    <Image fill src={photo.src} alt={photo.alt} sizes="(min-width: 1200px) 460px, (min-width: 720px) 43vw, calc(100vw - 56px)" />
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section id="destinations" className={styles.destinations + " " + styles.container} aria-labelledby="destinations-title">
            <div className={styles.sectionHead}>
              <h2 id="destinations-title">Somewhere worth sharing</h2>
              <p>Pick a place to see trips headed there.</p>
            </div>
            <ul className={styles.gallery}>
              {destinations.map(({ trip, photo }) => {
                const [place, region] = trip.destination.split(", ");
                return (
                  <li key={trip.id}>
                    <Link href={"/explore?destination=" + encodeURIComponent(trip.destination)}>
                      <Image fill src={photo.src} alt="" sizes="(min-width: 1200px) 250px, (min-width: 800px) 23vw, 44vw" />
                      <span><small>{region}</small><strong>{place}</strong></span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>

          <section className={styles.finalCall} aria-labelledby="start-title">
            <Mountain size={29} strokeWidth={1.4} aria-hidden="true" />
            <h2 id="start-title">Where are we going?</h2>
            <div className={styles.actions}>
              <Link href="/app" className={site.buttonPrimary}>Open Share Yarana <ArrowRight size={17} aria-hidden="true" /></Link>
              <Link href={authHref("signup", "/app")} className={site.buttonOnDark}>Sign up</Link>
            </div>
          </section>
        </main>

        <footer className={styles.footer}>
          <div className={styles.container + " " + styles.footerInner}>
            <SiteBrand href="/" />
            <nav aria-label="Website footer">
              <Link href="/verification">Travel safety</Link>
              <DialogButton dialogId="photo-credits" className={site.buttonText}>Photo credits</DialogButton>
            </nav>
          </div>
        </footer>
      </div>
      <PhotoCredits forestHero />
    </div>
  );
}
