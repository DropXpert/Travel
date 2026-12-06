import { photos } from "@/data/trip-listings";
import { Dialog } from "./dialog";
import styles from "./site.module.css";

export function PhotoCredits({ forestHero = false }: { forestHero?: boolean }) {
  return (
    <Dialog id="photo-credits" title="Image credits">
      {forestHero ? (
        <>
          <h3 className={styles.creditsHeading}>On this page</h3>
          <p>The scenery artwork and the travel photos on this page are AI-generated images created for Share Yarana.</p>
          <ul className={styles.credits}>
            <li>
              <a href="https://www.geoboundaries.org" target="_blank" rel="noreferrer">India map outline: geoBoundaries</a>{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a>
            </li>
          </ul>
          <h3 className={styles.creditsHeading}>Trip photos in the app</h3>
        </>
      ) : null}
      <p>Photographs from Wikimedia Commons, resized and displayed with responsive crops.</p>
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
