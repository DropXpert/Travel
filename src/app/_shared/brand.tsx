import Image from "next/image";
import Link from "next/link";
import { brandName } from "@/brand";
import styles from "./site.module.css";

export function SiteBrand({ href, className, original = false }: { href: string; className?: string; original?: boolean }) {
  return (
    <Link className={className ? `${styles.brand} ${className}` : styles.brand} href={href} aria-label={`${brandName} home`}>
      {original ? <Image className={styles.originalLogo} src="/share-yarana-logo.webp" alt="" width={576} height={156} loading="eager" unoptimized />
        : <>
          <Image className={styles.brandIcon} src="/share-yarana-icon.png" alt="" width={64} height={64} unoptimized />
          <span className={styles.wordmark} aria-hidden="true">Share <span>Yarana</span></span>
        </>}
    </Link>
  );
}
