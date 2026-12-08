"use client";

import { useCallback, useMemo, useState } from "react";
import Link from "next/link";
import styles from "./quiz.module.css";
import GrammarIcon, { TOPIC_LABELS } from "../visual/GrammarIcon";
import ShareButtons from "../visual/ShareButtons";
import { siteConfig } from "../../lib/siteConfig";
import type { MatchQuestion, McqQuestion, Question, SortQuestion, Visual } from "../../lib/demoQuiz";

type Resolution = { correct: boolean };
type ViewProps<T> = { q: T; resolved: Resolution | null; onResolve: (correct: boolean) => void };

// Same order on server and browser (avoids React hydration errors).
function hashStr(s: string) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
}
function scramble<T extends { id: string }>(arr: T[], salt: string): T[] {
  return [...arr].sort((a, b) => hashStr(a.id + salt) - hashStr(b.id + salt));
}

function Picture({ emoji, imageUrl, alt }: { emoji?: string; imageUrl?: string; alt?: string }) {
  if (imageUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={imageUrl} alt={alt ?? ""} className={styles.pictureImg} loading="lazy" />;
  }
  if (emoji) {
    return (
      <span className={styles.pictureEmoji} role="img" aria-label={alt ?? ""}>
        {emoji}
      </span>
    );
  }
  return null;
}

function VisualBox({ visual }: { visual?: Visual }) {
  if (!visual) return null;
  return (
    <div className={styles.visual}>
      {visual.icon && <GrammarIcon topic={visual.icon} size={64} />}
      <Picture emoji={visual.emoji} imageUrl={visual.imageUrl} alt={visual.alt} />
    </div>
  );
}

/* ---------- Multiple choice (text or picture options) ---------- */
function McqView({ q, resolved, onResolve }: ViewProps<McqQuestion>) {
  const [picked, setPicked] = useState<string | null>(null);
  const locked = resolved !== null;
  const hasPictures = q.options.some((o) => o.emoji || o.imageUrl);

  return (
    <>
      <div className={hasPictures ? styles.optionsGrid : styles.optionsList}>
        {q.options.map((o) => {
          const isPicked = picked === o.id;
          let state = "";
          if (locked) state = o.id === q.correctId ? styles.correct : isPicked ? styles.wrong : styles.dim;
          else if (isPicked) state = styles.picked;
          const showLabel = !!o.label && (locked || !(o.emoji || o.imageUrl));
          return (
            <button
              key={o.id}
              type="button"
              className={`${styles.option} ${hasPictures ? styles.optionPic : ""} ${state}`}
              onClick={() => !locked && setPicked(o.id)}
              disabled={locked}
              aria-pressed={isPicked}
              aria-label={o.label}
            >
              <Picture emoji={o.emoji} imageUrl={o.imageUrl} alt={o.label} />
              {showLabel && <span className={styles.optionLabel}>{o.label}</span>}
            </button>
          );
        })}
      </div>
      {!locked && (
        <button type="button" className={styles.primary} disabled={!picked} onClick={() => picked && onResolve(picked === q.correctId)}>
          Check ✓
        </button>
      )}
    </>
  );
}

/* ---------- Picture matching (tap a word, tap a picture - or drag) ---------- */
function MatchView({ q, resolved, onResolve }: ViewProps<MatchQuestion>) {
  const [selected, setSelected] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({}); // wordId -> pictureId
  const locked = resolved !== null;
  const words = useMemo(() => scramble(q.pairs, "w"), [q.pairs]);
  const pics = useMemo(() => scramble(q.pairs, "p"), [q.pairs]);
  const hueOf = (id: string) => q.pairs.findIndex((p) => p.id === id) % 6;
  const ownerOf = (picId: string) => Object.keys(matches).find((w) => matches[w] === picId);

  function assign(wordId: string, picId: string) {
    if (locked) return;
    setMatches((prev) => {
      const next = { ...prev };
      for (const k of Object.keys(next)) if (next[k] === picId) delete next[k];
      next[wordId] = picId;
      return next;
    });
    setSelected(null);
  }

  function tapWord(wordId: string) {
    if (locked) return;
    if (matches[wordId]) {
      setMatches((prev) => {
        const next = { ...prev };
        delete next[wordId];
        return next;
      });
      setSelected(wordId);
    } else {
      setSelected(selected === wordId ? null : wordId);
    }
  }

  function tapPic(picId: string) {
    if (locked) return;
    if (selected) return assign(selected, picId);
    const owner = ownerOf(picId);
    if (owner) {
      setMatches((prev) => {
        const next = { ...prev };
        delete next[owner];
        return next;
      });
    }
  }

  const allDone = Object.keys(matches).length === q.pairs.length;

  return (
    <>
      <p className={styles.tip}>Tap a word, then tap its picture. (You can also drag.)</p>
      <div className={styles.matchGrid}>
        <div className={styles.matchCol}>
          {words.map((p) => {
            const m = matches[p.id];
            const hue = m ? styles[`hue${hueOf(m)}`] : "";
            let state = "";
            if (locked) state = m === p.id ? styles.correct : styles.wrong;
            else if (selected === p.id) state = styles.picked;
            return (
              <button
                key={p.id}
                type="button"
                draggable={!locked}
                onDragStart={(e) => e.dataTransfer.setData("text/plain", p.id)}
                className={`${styles.matchWord} ${hue} ${state}`}
                onClick={() => tapWord(p.id)}
                disabled={locked}
                aria-pressed={selected === p.id}
              >
                {p.word}
              </button>
            );
          })}
        </div>
        <div className={styles.matchCol}>
          {pics.map((p) => {
            const owner = ownerOf(p.id);
            const hue = owner ? styles[`hue${hueOf(p.id)}`] : "";
            let state = "";
            if (locked && owner) state = owner === p.id ? styles.correct : styles.wrong;
            return (
              <button
                key={p.id}
                type="button"
                className={`${styles.matchPic} ${hue} ${state}`}
                onClick={() => tapPic(p.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const wordId = e.dataTransfer.getData("text/plain");
                  if (wordId) assign(wordId, p.id);
                }}
                disabled={locked}
                aria-label={owner ? `Picture, matched` : "Picture"}
              >
                <Picture emoji={p.emoji} imageUrl={p.imageUrl} alt="" />
              </button>
            );
          })}
        </div>
      </div>
      {!locked && (
        <button
          type="button"
          className={styles.primary}
          disabled={!allDone}
          onClick={() => onResolve(q.pairs.every((p) => matches[p.id] === p.id))}
        >
          Check ✓
        </button>
      )}
    </>
  );
}

/* ---------- Drag & drop sorting into boxes (tap or drag) ---------- */
function SortView({ q, resolved, onResolve }: ViewProps<SortQuestion>) {
  const [placed, setPlaced] = useState<Record<string, string>>({}); // itemId -> bucketId
  const [selected, setSelected] = useState<string | null>(null);
  const locked = resolved !== null;
  const items = useMemo(() => scramble(q.items, "s"), [q.items]);
  const pool = items.filter((i) => !placed[i.id]);

  function place(itemId: string, bucketId: string) {
    if (locked) return;
    setPlaced((p) => ({ ...p, [itemId]: bucketId }));
    setSelected(null);
  }
  function unplace(itemId: string) {
    if (locked) return;
    setPlaced((p) => {
      const n = { ...p };
      delete n[itemId];
      return n;
    });
  }

  const allDone = pool.length === 0;

  return (
    <>
      <p className={styles.tip}>Drag each word into a box. On a phone: tap the word, then tap the box.</p>
      <div className={styles.pool}>
        {pool.map((i) => (
          <button
            key={i.id}
            type="button"
            draggable={!locked}
            onDragStart={(e) => e.dataTransfer.setData("text/plain", i.id)}
            className={`${styles.chip} ${selected === i.id ? styles.picked : ""}`}
            onClick={() => setSelected(selected === i.id ? null : i.id)}
            aria-pressed={selected === i.id}
          >
            {i.label}
          </button>
        ))}
        {pool.length === 0 && <span className={styles.poolDone}>All words placed 🎉</span>}
      </div>
      <div className={styles.buckets}>
        {q.buckets.map((b, bi) => (
          <div
            key={b.id}
            className={`${styles.bucket} ${styles[`bucket${bi % 2}`]} ${selected ? styles.bucketReady : ""}`}
            onClick={() => selected && place(selected, b.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              const id = e.dataTransfer.getData("text/plain");
              if (id) place(id, b.id);
            }}
            role="group"
            aria-label={b.label}
          >
            <div className={styles.bucketTitle}>
              <span aria-hidden="true">{b.emoji}</span> {b.label}
            </div>
            <div className={styles.bucketItems}>
              {items
                .filter((i) => placed[i.id] === b.id)
                .map((i) => {
                  let state = "";
                  if (locked) state = i.bucketId === b.id ? styles.correct : styles.wrong;
                  return (
                    <button
                      key={i.id}
                      type="button"
                      className={`${styles.chip} ${state}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        unplace(i.id);
                      }}
                      disabled={locked}
                    >
                      {i.label}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
      {!locked && (
        <button
          type="button"
          className={styles.primary}
          disabled={!allDone}
          onClick={() => onResolve(q.items.every((i) => placed[i.id] === i.bucketId))}
        >
          Check ✓
        </button>
      )}
    </>
  );
}

/* ---------- The quiz player ---------- */
export default function QuizPlayer({ questions }: { questions: Question[] }) {
  const [idx, setIdx] = useState(0);
  const [resolved, setResolved] = useState<Resolution | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(0);

  const total = questions.length;
  const q = questions[idx];

  const onResolve = useCallback((correct: boolean) => {
    setResolved({ correct });
    if (correct) setScore((s) => s + 1);
  }, []);

  function next() {
    if (idx + 1 >= total) setDone(true);
    else {
      setIdx(idx + 1);
      setResolved(null);
    }
  }

  function restart() {
    setIdx(0);
    setResolved(null);
    setScore(0);
    setDone(false);
    setRound((r) => r + 1);
  }

  if (done) {
    const pct = Math.round((score / total) * 100);
    const stars = pct >= 85 ? 3 : pct >= 55 ? 2 : 1;
    const message =
      stars === 3 ? "Superstar! Amazing English!" : stars === 2 ? "Great work! Keep practising!" : "Good try! Practice makes perfect.";
    const shareText = `I scored ${score}/${total} on the free English quiz at ${siteConfig.siteName}! Can you beat me?`;
    const shareUrl = `${siteConfig.siteUrl}${siteConfig.routes.freeQuiz}`;
    return (
      <section className={styles.card} aria-live="polite">
        <div className={styles.confetti} aria-hidden="true">
          {["🎉", "⭐", "🎈", "✨", "🎊", "🌟"].map((c, i) => (
            <span key={i} style={{ left: `${8 + i * 16}%`, animationDelay: `${i * 0.25}s` }}>
              {c}
            </span>
          ))}
        </div>
        <h2 className={styles.resultTitle}>{message}</h2>
        <div className={styles.stars} aria-label={`${stars} out of 3 stars`}>
          {[1, 2, 3].map((s) => (
            <span key={s} className={s <= stars ? styles.starOn : styles.starOff}>
              ★
            </span>
          ))}
        </div>
        <p className={styles.score}>
          You scored <strong>{score}</strong> out of <strong>{total}</strong>
        </p>
        <div className={styles.ctaRow}>
          <Link href={siteConfig.routes.register} className={styles.primaryLink}>
            Join free & keep learning
          </Link>
          <Link href={siteConfig.routes.courses} className={styles.secondaryLink}>
            See courses
          </Link>
        </div>
        <button type="button" className={styles.ghost} onClick={restart}>
          ↻ Try again
        </button>
        <ShareButtons url={shareUrl} text={shareText} />
      </section>
    );
  }

  const progress = Math.round(((idx + (resolved ? 1 : 0)) / total) * 100);

  return (
    <section className={styles.card}>
      <div className={styles.topbar}>
        <span className={styles.counter}>
          Question {idx + 1} of {total}
        </span>
        <span className={styles.topic}>
          <GrammarIcon topic={q.topic} size={22} /> {TOPIC_LABELS[q.topic]}
        </span>
      </div>
      <div className={styles.bar} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={progress}>
        <div className={styles.barFill} style={{ width: `${progress}%` }} />
      </div>

      <VisualBox visual={q.visual} />
      <h2 className={styles.prompt}>{q.prompt}</h2>

      <div key={`${round}-${q.id}`}>
        {q.type === "mcq" && <McqView q={q} resolved={resolved} onResolve={onResolve} />}
        {q.type === "match" && <MatchView q={q} resolved={resolved} onResolve={onResolve} />}
        {q.type === "sort" && <SortView q={q} resolved={resolved} onResolve={onResolve} />}
      </div>

      {resolved && (
        <div className={`${styles.feedback} ${resolved.correct ? styles.fbGood : styles.fbTry}`} role="status" aria-live="polite">
          <strong>{resolved.correct ? "🌟 Great job!" : "💡 Nice try!"}</strong> {q.explain}
        </div>
      )}
      {resolved && (
        <button type="button" className={styles.primary} onClick={next}>
          {idx + 1 >= total ? "See my result 🎉" : "Next question →"}
        </button>
      )}
    </section>
  );
}
