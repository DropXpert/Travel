import { Suspense } from "react";
import { TripDiscovery } from "../_home/trip-discovery";
import styles from "../_home/home.module.css";
import { publicPageMetadata } from "../_shared/public-metadata";
import { SiteShell } from "../_shared/site-shell";
import site from "../_shared/site.module.css";

export const metadata = publicPageMetadata(
  "Travel plans",
  "Browse community trips, find people to travel with and share a plan of your own.",
  "/app",
);

export default function AppHomePage() {
  return (
    <SiteShell>
      <div className={site.container + " " + styles.appHome}>
        <header className={styles.appIntro}>
          <h1>Travel plans<span>.</span></h1>
        </header>
        <Suspense fallback={<p>Loading travel plans…</p>}><TripDiscovery /></Suspense>
      </div>
    </SiteShell>
  );
}
