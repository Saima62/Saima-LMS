"use client";

import { useState } from "react";
import styles from "./share.module.css";

type Props = { url: string; text: string; title?: string };

export default function ShareButtons({ url, text, title = "Saima Perveen English Academy" }: Props) {
  const [note, setNote] = useState("");

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      return true;
    } catch {
      return false;
    }
  }

  // Instagram has no web "share" link. On phones we open the phone's share sheet
  // (where Instagram appears). On computers we copy the link instead.
  async function shareInstagram() {
    const nav = typeof navigator !== "undefined" ? navigator : undefined;
    if (nav && typeof nav.share === "function") {
      try {
        await nav.share({ title, text, url });
        return;
      } catch {
        return; // user closed the share sheet
      }
    }
    const ok = await copyLink();
    setNote(ok ? "Link copied! Paste it in your Instagram story, bio or chat." : "Copy this link: " + url);
  }

  async function onCopy() {
    const ok = await copyLink();
    setNote(ok ? "Link copied!" : "Copy this link: " + url);
  }

  return (
    <div className={styles.wrap}>
      <p className={styles.label}>Share with friends and parents</p>
      <div className={styles.row}>
        <a className={`${styles.btn} ${styles.wa}`} href={whatsapp} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">💬</span> WhatsApp
        </a>
        <a className={`${styles.btn} ${styles.fb}`} href={facebook} target="_blank" rel="noopener noreferrer">
          <span aria-hidden="true">👍</span> Facebook
        </a>
        <button type="button" className={`${styles.btn} ${styles.ig}`} onClick={shareInstagram}>
          <span aria-hidden="true">📸</span> Instagram
        </button>
        <button type="button" className={`${styles.btn} ${styles.copy}`} onClick={onCopy}>
          <span aria-hidden="true">🔗</span> Copy link
        </button>
      </div>
      {note && (
        <p className={styles.note} role="status">
          {note}
        </p>
      )}
    </div>
  );
}
