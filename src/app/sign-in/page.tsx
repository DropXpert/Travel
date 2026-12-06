import { ArrowLeft, Heart, MapPin, UsersRound } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { Fraunces, Kalam } from "next/font/google";
import localFont from "next/font/local";
import Link from "next/link";
import { safeAuthReturn } from "@/navigation/auth";
import { SiteBrand } from "../_shared/brand";
import site from "../_shared/site.module.css";
import { AuthEntry } from "./auth-entry";
import styles from "./sign-in.module.css";

const googleSans = localFont({
  src: "./google-sans-medium.woff2",
  variable: "--font-google-sans",
  weight: "500",
  display: "swap",
});

const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", display: "swap", axes: ["SOFT", "opsz"] });
const script = Kalam({ subsets: ["latin"], variable: "--font-script", display: "swap", weight: ["700"] });

export const metadata: Metadata = {
  title: "Sign In and Sign Up",
  description: "Sign in to Share Yarana, find travel companions and explore community trips.",
};

export default async function SignInPage({ searchParams }: {
  searchParams: Promise<{ mode?: string | string[]; returnTo?: string | string[] }>;
}) {
  const { mode, returnTo: requestedReturn } = await searchParams;
  const returnTo = safeAuthReturn(requestedReturn);
  const authMode = mode === "signup" ? "signup" : "login";

  return (
    <div className={`${styles.page} ${googleSans.variable} ${serif.variable} ${script.variable}`}>
      <div className={styles.scenery} aria-hidden="true">
        <Image fill src="/login.webp" alt="" preload sizes="100vw" />
      </div>
      <a className={site.skipLink} href="#auth-main">Skip to content</a>
      <header className={styles.header}>
        <SiteBrand href="/" className={styles.brand} />
        <Link href={returnTo} className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to Share Yarana
        </Link>
      </header>
      <main id="auth-main" tabIndex={-1} className={styles.layout}>
        <div className={styles.story}>
          <p className={styles.tagline}>
            Find your people.<br />Share the <span className={styles.taglineScript}>adventure.</span>
            <svg className={styles.taglineRays} viewBox="0 0 40 40" aria-hidden="true"><path d="M8 18 L12 4 M18 22 L32 10 M22 32 L38 28" /></svg>
          </p>
          <p className={styles.storyNote}>A community travel platform for India.</p>
          <ul className={styles.storyPerks}>
            <li><span><UsersRound size={22} strokeWidth={1.8} aria-hidden="true" /></span>Meet Travel Buddies</li>
            <li><span><MapPin size={22} strokeWidth={1.8} aria-hidden="true" /></span>Explore Real Trips</li>
            <li><span><Heart size={22} strokeWidth={1.8} aria-hidden="true" /></span>Travel Together</li>
          </ul>
        </div>
        <AuthEntry key={authMode} mode={authMode} returnTo={returnTo} />
      </main>
    </div>
  );
}
