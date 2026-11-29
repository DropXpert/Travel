"use client";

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
      <nav className={styles.switcher} aria-label="Account entry">
        <Link href={authHref("login", returnTo)} aria-current={mode === "login" ? "page" : undefined}>Sign In</Link>
        <Link href={authHref("signup", returnTo)} aria-current={mode === "signup" ? "page" : undefined}>Sign Up</Link>
      </nav>
      {explanation ? (
        <div className={styles.confirmation}>
          <h1 ref={heading} id="auth-title" tabIndex={-1}>Google sign-in, explained.</h1>
          <p className={styles.demoNote}>Google sign-in is not connected in this browser walkthrough. No Google account has been accessed, and you are not signed in.</p>
          <ol className={styles.flowSteps}>
            <li>Choose your Google account on Google&apos;s secure sign-in screen.</li>
            <li>Return to Share Yarana and complete your traveller profile.</li>
            <li>Find trips, request to join or share your own plan.</li>
          </ol>
          <p className={styles.demoNote}>Share Yarana does not verify identities. Get to know travellers before accepting requests.</p>
          <Link href="/verification" className={styles.textLink}>Travel safety guidance</Link>
          <Link href={onboardingHref(returnTo)} className={site.buttonPrimary + " " + styles.fullButton}>Try travel preferences</Link>
          <p className={styles.demoNote}>You can explore the local walkthrough without creating an account.</p>
          <button type="button" className={site.buttonOutline + " " + styles.fullButton} onClick={() => changeStep(false)}>Back to sign-in</button>
        </div>
      ) : (
        <>
          <div className={styles.intro}>
            <h1 id="auth-title">{mode === "signup" ? "Join Share Yarana" : "Welcome back"}<span>.</span></h1>
            <p>{mode === "signup" ? "Find travel companions, join trips or share a plan of your own. It’s free." : "Pick up where you left off."}</p>
          </div>
          <div className={styles.methods} role="group" aria-label="Sign-in methods" aria-describedby="auth-demo-note">
            <button ref={googleButton} type="button" className={styles.methodButton + " " + styles.googleButton} onClick={() => changeStep(true)}>
              <Image src="/brand/google-g.png" width={200} height={204} alt="" unoptimized />
              <span>Continue with Google</span>
            </button>
          </div>
          <p className={styles.demoNote} id="auth-demo-note">This is a demo. Google sign-in isn’t connected here.</p>
        </>
      )}
    </section>
  );
}
