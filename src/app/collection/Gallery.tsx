"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./collection.module.css";

type Photo = { readonly file: string; readonly label: string };

export default function Gallery({ id, name, photos }: { id: string; name: string; photos: readonly Photo[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className={styles.gallery}>
      <div className={styles.stage}>
        {photos.map((photo, i) => (
          <Image
            key={photo.file}
            src={`/${id}/${photo.file}.jpg`}
            alt={i === active ? `${name} bottle ${photo.label}` : ""}
            fill
            sizes="(max-width: 700px) 48vw, 440px"
            loading={i === 0 ? "eager" : "lazy"}
            className={i === active ? styles.on : undefined}
          />
        ))}
      </div>
      <div className={styles.thumbs}>
        {photos.map((photo, i) => (
          <button
            key={photo.file}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`Show ${name} ${photo.label}`}
            aria-pressed={i === active}
          >
            <Image src={`/${id}/${photo.file}.jpg`} alt="" fill sizes="64px" />
          </button>
        ))}
      </div>
    </div>
  );
}
