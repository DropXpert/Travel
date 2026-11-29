import { Plus, UserRound } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { brandName } from "@/brand";
import { primaryNavigation } from "@/navigation/primary";
import { SiteBrand } from "./brand";
import { DemoAccount } from "./demo-account";
import { DialogButton } from "./dialog-button";
import { LoginLink } from "./login-link";
import { PhotoCredits } from "./photo-credits";
import styles from "./site.module.css";

export function SiteShell({ children, isExplore = false, isCommunity = false, isCommunityDetail = false, isDashboard = false, isTrip = false, isTripGroup = false, isCreate = false, profilePage, mobileAction }: {
  children: ReactNode;
  isExplore?: boolean;
  isCommunity?: boolean;
  isCommunityDetail?: boolean;
  isDashboard?: boolean | "detail";
  isTrip?: boolean;
  isTripGroup?: boolean;
  isCreate?: boolean;
  profilePage?: "own" | "public";
  mobileAction?: ReactNode;
}) {
  const exploreHref = isExplore ? "#top" : "/explore";
  const createHref = isCreate ? "#top" : "/trips/new";
  const ownProfile = profilePage === "own";
  const profileHref = ownProfile ? "#top" : "/profile";
  const dashboardDetail = isDashboard === "detail";
  const activeHref = isDashboard === true ? "/dashboard" : isExplore ? "/explore" : isCommunity ? "/community" : ownProfile ? "/profile" : undefined;
  const profileLink = (
    <Link href={profileHref} className={styles.iconButton} aria-label="My profile" aria-current={ownProfile ? "page" : undefined}>
      <UserRound size={21} aria-hidden="true" />
    </Link>
  );
  const bottomNav = !isTrip && !isCreate && (
    <nav className={styles.bottomNav} aria-label={`${brandName} main navigation`}>
      {primaryNavigation.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href === "/explore" ? exploreHref : href === "/trips/new" ? createHref : href === "/profile" ? profileHref : href}
          className={href === "/trips/new" ? styles.bottomCreate : undefined}
          aria-current={href === activeHref ? "page" : undefined}
          data-section-active={((isCommunityDetail && href === "/community") || (dashboardDetail && href === "/dashboard") || (isTripGroup && href === "/explore")) || undefined}
        >
          <span><Icon size={21} aria-hidden="true" /></span>{label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className={[styles.site, isTrip && styles.tripSite, isCreate && styles.createSite, mobileAction && styles.siteWithAction].filter(Boolean).join(" ")} id="top">
      <a className={styles.skipLink} href="#main-content">Skip to content</a>
      <header className={isTrip ? styles.header + " " + styles.desktopOnly : styles.header}>
        <div className={styles.container + " " + styles.headerInner}>
          <SiteBrand href="/app" />
          <nav className={styles.desktopNav} aria-label={`${brandName} main navigation`}>
            <Link href={exploreHref} aria-current={isExplore ? "page" : undefined} data-section-active={isTrip || isTripGroup || undefined}>Explore Trips</Link>
            <Link href="/community" aria-current={isCommunity ? "page" : undefined} data-section-active={isCommunityDetail || undefined}>Communities</Link>
            <Link href="/#how-it-works">How It Works</Link>
            <Link href="/dashboard" aria-current={isDashboard === true ? "page" : undefined} data-section-active={dashboardDetail || undefined}>My trips</Link>
          </nav>
          <div className={styles.mobileAccount}>
            <LoginLink className={styles.buttonText} />
            {profileLink}
          </div>
          <div className={styles.desktopActions}>
            <LoginLink className={styles.buttonText} />
            {profileLink}
            <Link href={createHref} aria-current={isCreate ? "page" : undefined} className={styles.buttonPrimary}>
              <Plus size={18} aria-hidden="true" />Create a Trip
            </Link>
          </div>
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <DemoAccount />
        {children}
      </main>

      <footer className={styles.footer}>
        <div className={styles.container + " " + styles.footerInner}>
          <SiteBrand href="/app" />
          <nav aria-label="Footer">
            <Link href={exploreHref}>Explore</Link>
            <Link href="/">About Share Yarana</Link>
            <DialogButton dialogId="photo-credits" className={styles.buttonText}>Photo credits</DialogButton>
          </nav>
        </div>
      </footer>

      {mobileAction ? (
        <div className={styles.mobileDock}>
          <div className={styles.mobileAction}>{mobileAction}</div>
          {bottomNav}
        </div>
      ) : bottomNav}

      <PhotoCredits />
    </div>
  );
}
