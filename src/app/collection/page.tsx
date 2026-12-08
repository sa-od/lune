import type { Metadata } from "next";
import Atmosphere from "./Atmosphere";
import Gallery from "./Gallery";
import NoteArt from "./NoteArt";
import { INSTAGRAM, INSTAGRAM_DM, WHATSAPP, scents, whatsappFor } from "./scents";
import styles from "./collection.module.css";

export const metadata: Metadata = {
  title: "Collection",
  description:
    "Jupitor and Pluto by LUNE. Eau de Parfum, 50 ml. Message us on WhatsApp or Instagram for the price. Delivery within Kerala.",
};

const layers = [
  ["First spray", "top"],
  ["After a while", "heart"],
  ["What stays", "base"],
] as const;

export default function CollectionPage() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        {/* The home page is a static file served by a rewrite, so this is a full navigation. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" className={styles.wordmark}>LUNE</a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={styles.headerLink}>
          @lune_perfumes_
        </a>
      </header>

      <main>
        <section className={styles.sky}>
          <h1 className={styles.title}>Jupitor or Pluto?</h1>
          <p className={styles.lede}>Eau de Parfum, 50 ml. Message us for the price.</p>

          <div className={styles.pair}>
            {scents.map((s) => (
              <article key={s.id} id={s.id} className={`${styles.scent} ${styles[s.id]}`}>
                <Gallery id={s.id} name={s.name} photos={s.photos} />
                <h2 className={styles.name}>{s.name}</h2>
                <p className={styles.smell}>{s.smell}</p>
                <div className={styles.actions}>
                  <a className={styles.primary} href={whatsappFor(s.name)} target="_blank" rel="noopener noreferrer" aria-label={`Ask the price of ${s.name} on WhatsApp`}>
                    WhatsApp
                  </a>
                  <a className={styles.secondary} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer" aria-label={`Ask the price of ${s.name} on Instagram`}>
                    Instagram
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.compare} aria-labelledby="compare-title">
          <h2 id="compare-title" className={styles.heading}>How they smell</h2>
          <Atmosphere>
            <table className={styles.table}>
              <thead>
                <tr>
                  {scents.map((s) => (
                    <th key={s.id} scope="col" className={styles[s.id]}>{s.name}</th>
                  ))}
                </tr>
              </thead>
              {layers.map(([label, key]) => (
                <tbody key={key}>
                  <tr>
                    <th colSpan={2} scope="rowgroup" className={styles.layer}>{label}</th>
                  </tr>
                  <tr>
                    {scents.map((s) => (
                      <td key={s.id}>
                        {s[key].map((note) => (
                          <span key={note}>
                            <NoteArt note={note} />
                            {note}
                          </span>
                        ))}
                      </td>
                    ))}
                  </tr>
                </tbody>
              ))}
            </table>
          </Atmosphere>
        </section>

        <section className={styles.meadow} aria-labelledby="order-title">
          <h2 id="order-title" className={styles.heading}>How to order</h2>
          <ol className={styles.steps}>
            <li>Message us on WhatsApp or Instagram.</li>
            <li>Tell us which one you want and we’ll share the price.</li>
            <li>We deliver within Kerala.</li>
          </ol>
          <div className={styles.actions}>
            <a className={styles.primary} href={WHATSAPP} target="_blank" rel="noopener noreferrer">Message on WhatsApp</a>
            <a className={styles.secondary} href={INSTAGRAM_DM} target="_blank" rel="noopener noreferrer">DM on Instagram</a>
          </div>
          <footer className={styles.footer}>© {new Date().getFullYear()} LUNE Perfumes</footer>
        </section>
      </main>
    </div>
  );
}
