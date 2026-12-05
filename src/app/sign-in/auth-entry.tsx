"use client";

import { Plus, UserRound } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { authHref, onboardingHref, type AuthMode } from "@/navigation/auth";
import site from "../_shared/site.module.css";
import styles from "./sign-in.module.css";

export function AuthEntry({ mode, returnTo }: { mode: AuthMode; returnTo: string }) {
  const [explanation, setExplanation] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const googleButton = useRef<HTMLButtonElement>(null);
  const changingStep = useRef(false);

  useEffect(() => {
    if (!changingStep.current) return;
    changingStep.current = false;
    if (explanation) heading.current?.focus();
    else googleButton.current?.focus();
  }, [explanation]);

  function changeStep(next: boolean) {
    changingStep.current = true;
    setExplanation(next);
  }

  return (
    <section className={styles.panel} aria-labelledby="auth-title">
      <div className={styles.panelArt} aria-hidden="true">
        <svg viewBox="0 0 400 90" preserveAspectRatio="none">
          <path className={styles.panelHills} d="M0 90 L0 62 L50 40 L80 52 L130 22 L175 50 L215 30 L250 48 L300 18 L345 46 L400 34 L400 90 Z" />
          <path className={styles.panelHillsFront} d="M0 90 L0 74 L60 58 L110 70 L170 50 L230 68 L290 54 L350 70 L400 60 L400 90 Z" />
        </svg>
        <Image className={styles.panelLogo} src="/share-yarana-icon.png" width={64} height={64} alt="" unoptimized />
      </div>
      <nav className={styles.switcher} aria-label="Account entry">
        <Link href={authHref("login", returnTo)} aria-current={mode === "login" ? "page" : undefined}><UserRound size={18} aria-hidden="true" />Sign In</Link>
        <Link href={authHref("signup", returnTo)} aria-current={mode === "signup" ? "page" : undefined}><Plus size={18} aria-hidden="true" />Sign Up</Link>
      </nav>
      {explanation ? (
        <div className={styles.confirmation}>
          <h1 ref={heading} id="auth-title" tabIndex={-1}>Google sign-in is unavailable.</h1>
          <Link href={returnTo} className={site.buttonPrimary + " " + styles.fullButton}>Continue browsing</Link>
          <Link href={onboardingHref(returnTo)} className={styles.textLink}>Set travel preferences</Link>
          <button type="button" className={site.buttonOutline + " " + styles.fullButton} onClick={() => changeStep(false)}>Back to sign-in</button>
        </div>
      ) : (
        <>
          <div className={styles.intro}>
            <h1 id="auth-title">{mode === "signup" ? "Join Share Yarana" : "Welcome back"}<span>.</span></h1>
            <p>{mode === "signup" ? "Find travel companions, join trips or share a plan of your own. It’s free." : "Pick up where you left off."}</p>
          </div>
          <div className={styles.methods} role="group" aria-label="Sign-in methods">
            <button ref={googleButton} type="button" className={styles.methodButton + " " + styles.googleButton} onClick={() => changeStep(true)}>
              <Image src="/brand/google-g.png" width={200} height={204} alt="" unoptimized />
              <span>Continue with Google</span>
            </button>
          </div>
        </>
      )}
    </section>
  );
}
