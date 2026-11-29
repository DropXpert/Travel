import { ArrowRight, Compass, MapPin, Plus, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { communities } from "@/data/communities";
import { photos, tripListings } from "@/data/trip-listings";
import { TripDiscovery } from "./_home/trip-discovery";
import styles from "./_home/home.module.css";
import { DemoAccount } from "./_shared/demo-account";
import { siteOpenGraph } from "./_shared/public-metadata";
import { SiteShell } from "./_shared/site-shell";
import site from "./_shared/site.module.css";

const lake = "/brand/himalayan-lake.webp";
const featuredTrips = new Set([
  "nandi-hills-morning-hike", "coorg-coffee-country-road-trip",
  "guided-harishchandragad-trek", "vagamon-slow-weekend",
]);
const destinations = tripListings.filter(({ trip }) => featuredTrips.has(trip.slug));

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...siteOpenGraph, url: "/", images: [{ url: lake, alt: "Illustrated Himalayan lakeside overlook" }] },
};

export default function HomePage() {
  return (
    <SiteShell isHome>
      <section className={styles.hero} aria-labelledby="hero-title">
        <Image className={styles.heroImage} src={lake} alt="" fill preload sizes="100vw" />
        <div className={styles.heroInner + " " + site.container}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>Community travel across India</p>
            <h1 id="hero-title">Find your people.<br /><span>Share the adventure.</span></h1>
            <p>Find a crew for your next trek, road trip or long weekend. Come solo, as a couple or with family.</p>
            <div className={styles.actions}>
              <Link href="/explore" className={site.buttonPrimary}><Compass size={18} aria-hidden="true" /> Explore Trips</Link>
              <Link href="/trips/new" className={site.buttonOnDark}><Plus size={18} aria-hidden="true" /> Create Trip</Link>
            </div>
          </div>
          <ul className={styles.heroLinks}>
            <li><Link href="#destinations-title"><MapPin size={19} aria-hidden="true" /><span>Explore by destination</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
            <li><Link href="#communities-title"><UsersRound size={19} aria-hidden="true" /><span>Find your travel crew</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
            <li><Link href="#how-it-works"><Compass size={19} aria-hidden="true" /><span>See how it works</span><ArrowRight size={16} aria-hidden="true" /></Link></li>
          </ul>
        </div>
      </section>

      <section className={styles.destinations + " " + site.container} aria-labelledby="destinations-title">
        <div className={styles.sectionHeading}>
          <div><h2 id="destinations-title">Somewhere worth sharing</h2><p>Pick a place. See what people are planning there.</p></div>
          <Link href="/explore">Explore all <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        <ul className={styles.destinationGrid}>
          {destinations.map(({ trip, photo }) => {
            const [name, region] = trip.destination.split(", ");
            return <li key={trip.id}>
              <Link className={styles.photoTile} href={"/explore?destination=" + encodeURIComponent(trip.destination)}>
                <Image src={photo.src} alt="" fill sizes="(min-width: 1264px) 290px, (min-width: 800px) 23vw, 45vw" />
                <span className={styles.tileCaption}><small>{region}</small><strong>{name}</strong></span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
            </li>;
          })}
        </ul>
      </section>

      <section className={styles.communityFeature} aria-labelledby="communities-title">
        <Image className={styles.featureBackdrop} src={photos.coorg.src} alt="" fill sizes="100vw" />
        <div className={styles.featureInner + " " + site.container}>
          <div>
            <h2 id="communities-title">Find your kind of crew.</h2>
            <p>Meet hikers, road trippers and weekend explorers who travel at your pace.</p>
            <Link href="/community" className={site.buttonOnDark}>Discover communities <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className={styles.communityTiles}>
            {communities.slice(0, 3).map(({ id, name, city, photo }) => (
              <li key={id}>
                <Link href={"/community/" + id} className={styles.photoTile}>
                  <Image src={photos[photo].src} alt="" fill sizes="(min-width: 1264px) 220px, (min-width: 800px) 18vw, 45vw" />
                  <span className={styles.tileCaption}><small>{city}</small><strong>{name}</strong></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className={styles.discoveryLayout}>
        <DemoAccount />
        <div className={site.container}>
          <Suspense fallback={<p>Loading travel plans…</p>}><TripDiscovery /></Suspense>
        </div>
      </div>

      <section id="how-it-works" className={styles.how + " " + site.container} aria-labelledby="how-title">
        <div className={styles.sectionHeading}><h2 id="how-title">From a plan to a trip together</h2></div>
        <ol>
          <li><Compass size={21} aria-hidden="true" /><h3>Find a trip</h3><p>Pick a destination and check that the dates, pace and group suit you.</p></li>
          <li><UsersRound size={21} aria-hidden="true" /><h3>Request to join</h3><p>Introduce yourself to the host. They decide who joins their trip.</p></li>
          <li><MapPin size={21} aria-hidden="true" /><h3>Make a plan together</h3><p>Once accepted, use the group space to agree on the itinerary and meeting point.</p></li>
        </ol>
        <p className={styles.closing}>Free to explore, free to host, free to join. Find your people. Share the adventure.</p>
        <Link href="/verification" className={site.verificationLink}>Travel safety guidance <ArrowRight size={16} aria-hidden="true" /></Link>
      </section>
    </SiteShell>
  );
}
