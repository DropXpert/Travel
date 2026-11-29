import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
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

export const metadata: Metadata = {
  title: "Sign In and Sign Up",
  description: "Explore the Google sign-in walkthrough for Share Yarana. No account is created or verified.",
};

export default async function SignInPage({ searchParams }: {
  searchParams: Promise<{ mode?: string | string[]; returnTo?: string | string[] }>;
}) {
  const { mode, returnTo: requestedReturn } = await searchParams;
  const returnTo = safeAuthReturn(requestedReturn);
  const authMode = mode === "signup" ? "signup" : "login";

  return (
    <div className={styles.page + " " + googleSans.variable}>
      <a className={site.skipLink} href="#auth-main">Skip to content</a>
      <header className={styles.header}>
        <SiteBrand href="/" className={styles.brand} original />
        <Link href={returnTo} className={styles.back}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to Share Yarana
        </Link>
      </header>
      <main id="auth-main" tabIndex={-1} className={styles.layout}>
        <div className={styles.scenery} aria-hidden="true">
          <Image fill src="/brand/moonlit-camp.webp" alt="" preload
            sizes="(min-width: 1200px) 1152px, calc(100vw - 32px)" />
        </div>
        <div className={styles.story}>
          <p className={styles.tagline}>Find your people.<br /><span>Share the adventure.</span></p>
          <p className={styles.storyNote}>For solo plans, trips for two and family weekends.</p>
        </div>
        <AuthEntry key={authMode} mode={authMode} returnTo={returnTo} />
      </main>
    </div>
  );
}
