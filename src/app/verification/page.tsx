import {
  CalendarDays, CircleAlert, Compass, Flag, MapPin, MessageCircle, Shield, UsersRound, Wallet,
} from "lucide-react";
import { publicPageMetadata } from "../_shared/public-metadata";
import { SiteShell } from "../_shared/site-shell";
import site from "../_shared/site.module.css";
import styles from "./verification.module.css";

export const metadata = publicPageMetadata(
  "Traveller Safety",
  "Get to know fellow travellers before accepting a request on Share Yarana.",
  "/verification",
);

const privacy = [
  "Do not upload or exchange identity documents through Share Yarana.",
  "Keep phone numbers, addresses and family details out of public posts.",
  "Never share an OTP or password with another traveller.",
];

const safetyTips = [
  { title: "Read the trip details", text: "Check the route, pace and what the host expects from the group.", icon: CalendarDays },
  { title: "Talk before meeting", text: "Ask questions and make sure everyone agrees on the plans.", icon: MessageCircle },
  { title: "Meet somewhere public", text: "Pick a well-used meeting point where you can arrive and leave on your own.", icon: MapPin },
  { title: "Share your plans", text: "Let someone you trust know where you’re going and when you expect to be back.", icon: Compass },
  { title: "Pause before paying", text: "Be wary of unexpected requests to pay in advance, especially under pressure.", icon: Wallet },
  { title: "Report inappropriate behaviour", text: "Flag harassment, impersonation or unsafe conduct through the platform’s reporting tools when available.", icon: Flag },
] as const;

export default function VerificationPage() {
  return (
    <SiteShell isVerification>
      <div className={site.container + " " + styles.page}>
        <header className={styles.intro}>
          <div>
            <p className={styles.eyebrow}>Traveller safety</p>
            <h1>Good adventures start with <span>trust.</span></h1>
            <p className={styles.lead}>Before you travel together, we want everyone to feel a little more comfortable knowing who’s joining.</p>
          </div>
          <div className={styles.policy}>
            <span className={styles.shield}><Shield size={29} strokeWidth={1.7} aria-hidden="true" /></span>
            <div>
              <h2>Explore freely</h2>
              <p>Anyone can browse trips. Use Google to sign in when live accounts are enabled. The browser demo stays open.</p>
            </div>
          </div>
        </header>

        <section className={styles.requirements} aria-label="Host safety guidance">
          <div>
            <h2>Before accepting a request</h2>
            <p>Confirm the traveller&apos;s identity before accepting. Review their profile and speak with them first.</p>
            <p>Share Yarana does not verify identities or collect ID documents.</p>
            <p className={styles.caution}><CircleAlert size={19} aria-hidden="true" />Google sign-in does not establish someone&apos;s identity or guarantee anyone&apos;s safety.</p>
          </div>
        </section>

        <section className={styles.privacy} aria-labelledby="verification-privacy">
          <div>
            <h2 id="verification-privacy">Your identity stays yours</h2>
            <p>Get to know each other while keeping sensitive details private.</p>
            <ul>{privacy.map((principle) => <li key={principle}>{principle}</li>)}</ul>
          </div>
          <div className={styles.family}>
            <UsersRound size={25} aria-hidden="true" />
            <h3>Travelling as a family?</h3>
            <p>An adult account holder manages family participation. Children’s documents and personal details stay out of this flow, and family contact details should stay private.</p>
          </div>
        </section>

        <section className={styles.safety} aria-labelledby="verification-safety">
          <h2 id="verification-safety">Before you head out</h2>
          <ul>
            {safetyTips.map(({ title, text, icon: Icon }) => (
              <li key={title}>
                <Icon size={21} aria-hidden="true" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </SiteShell>
  );
}
