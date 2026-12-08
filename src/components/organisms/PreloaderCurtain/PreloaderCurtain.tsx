import { useEffect, useState } from "react";
import { PROFILE } from "../../../data/portfolioData";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import styles from "./PreloaderCurtain.module.css";

const PHRASES = [
  "READING BETWEEN THE DATA...",
  "SHARPENING THE HOOK...",
  "TERBANG, BEBAS DAN LEPAS.",
];

export function PreloaderCurtain({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [gone, setGone] = useState(false);
  const [fontReady, setFontReady] = useState(false);

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setFontReady(true);
    }, 500);

    if (document.fonts?.load) {
      document.fonts
        .load('400 48px "Great Vibes"')
        .then(() => {
          if (active) setFontReady(true);
        })
        .catch(() => {
          if (active) setFontReady(true);
        });
    } else {
      setFontReady(true);
    }

    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const start = performance.now();
    const duration = 1250;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - ratio, 2.6);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setExiting(true);
          onComplete();
          setTimeout(() => setGone(true), 880);
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete]);

  const handleSkip = () => {
    setProgress(100);
    setExiting(true);
    onComplete();
    setTimeout(() => setGone(true), 880);
  };

  if (gone) return null;

  const phraseIndex = progress < 40 ? 0 : progress < 82 ? 1 : 2;

  return (
    <div
      className={`${styles.curtain} ${exiting ? styles.curtainExit : ""}`}
      aria-hidden={exiting}
    >
      <HorizontalLayout justify="space-between" align="center" mainAxisSize="max">
        <Text
          size="overline"
          color="gold"
          letterSpacing="0.22em"
          style={{ textTransform: "uppercase" }}
        >
          ISSUE NO. 01 · 2026
        </Text>
        <button type="button" className={styles.skipBtn} onClick={handleSkip}>
          Enter Issue →
        </button>
      </HorizontalLayout>

      <div className={styles.centerStage}>
        <span className={styles.kicker}>{PHRASES[phraseIndex]}</span>
        <h2
          className={`${styles.scriptMark} ${
            fontReady ? styles.scriptMarkReady : ""
          }`}
        >
          {PROFILE.brandTitle}
        </h2>
        <div className={styles.progressTrack}>
          <div
            className={styles.progressFill}
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className={styles.counter}>
          {String(progress).padStart(2, "0")}%
        </div>
      </div>

      <HorizontalLayout justify="space-between" align="center" mainAxisSize="max">
        <Text size="caption" color="neutral_300" style={{ opacity: 0.78 }}>
          {PROFILE.fullName}
        </Text>
        <Text size="caption" fontFamily="sans" color="gold">
          Copywriter · Research &amp; Story
        </Text>
      </HorizontalLayout>
    </div>
  );
}
