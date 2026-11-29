import { photos } from "@/data/trip-listings";
import { Dialog } from "./dialog";
import styles from "./site.module.css";

export function PhotoCredits({ forestHero = false }: { forestHero?: boolean }) {
  return (
    <Dialog id="photo-credits" title="Photo credits">
      <p>Photographs from Wikimedia Commons, resized and displayed with responsive crops.</p>
      {forestHero && <p>The cover artwork was created for Share Yarana.</p>}
      <ul className={styles.credits}>
        {Object.values(photos).map(({ title, author, source, license, licenseUrl }) => (
          <li key={source}>
            <a href={source} target="_blank" rel="noreferrer">{title} by {author}</a>{" "}
            <a href={licenseUrl} target="_blank" rel="noreferrer">{license}</a>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
