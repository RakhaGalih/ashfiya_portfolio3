import { useEffect, useState } from "react";
import { TESTIMONIALS } from "../../../data/testimonials";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import styles from "./TestimonialsSection.module.css";

function useTypewriter(text: string, active: boolean, speedMs = 20) {
  const [state, setState] = useState<{ text: string; len: number }>({
    text,
    len: 0,
  });

  useEffect(() => {
    if (!active) return;
    let idx = 0;
    const timer = window.setInterval(() => {
      idx += 1;
      setState({ text, len: idx });
      if (idx >= text.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [text, active, speedMs]);

  if (!active) return text;
  const visibleLen = state.text === text ? state.len : 0;
  return text.slice(0, visibleLen);
}

export function TestimonialsSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [timerPaused, setTimerPaused] = useState(false);
  const [shuffleKey, setShuffleKey] = useState(0);

  const active = TESTIMONIALS[selectedIdx];
  const previous = prevIdx !== null ? TESTIMONIALS[prevIdx] : null;
  const typedQuote = useTypewriter(active.quote, isVisible, 16);

  const triggerShuffleTo = (nextIdx: number) => {
    setPrevIdx(selectedIdx);
    setSelectedIdx(nextIdx);
    setShuffleKey((k) => k + 1);
  };

  useEffect(() => {
    if (!isVisible || timerPaused) return;
    const timer = window.setInterval(() => {
      setPrevIdx(selectedIdx);
      setSelectedIdx((prev) => (prev + 1) % TESTIMONIALS.length);
      setShuffleKey((k) => k + 1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [isVisible, timerPaused, selectedIdx]);

  useEffect(() => {
    if (prevIdx === null) return;
    const cleanup = window.setTimeout(() => setPrevIdx(null), 960);
    return () => window.clearTimeout(cleanup);
  }, [prevIdx, shuffleKey]);

  const handleSelectTestimonial = (idx: number) => {
    setTimerPaused(true);
    if (idx !== selectedIdx) {
      triggerShuffleTo(idx);
    }
  };

  const handleShuffleNext = () => {
    setTimerPaused(true);
    triggerShuffleTo((selectedIdx + 1) % TESTIMONIALS.length);
  };

  return (
    <section
      id="testimonials"
      ref={ref}
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "84px 20px" : "136px 36px",
        color: "var(--dark)",
        overflow: "hidden",
      }}
    >
      <div
        className={`reveal-block ${isVisible ? "is-visible" : ""}`}
        style={{ maxWidth: 1120, margin: "0 auto" }}
      >
        <HorizontalLayout
          justify="space-between"
          align="center"
          wrap
          gap={12}
          mainAxisSize="max"
        >
          <Text
            size="overline"
            color="primary"
            letterSpacing="0.24em"
            style={{ textTransform: "uppercase" }}
          >
            05 / TESTIMONIALS
          </Text>
          <Text size="caption" fontFamily="sans" color="neutral_600">
            Words from collaborators &amp; teams
          </Text>
        </HorizontalLayout>

        <Spacer height={isMobile ? 36 : 56} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 0.9fr) minmax(0, 1.1fr)",
            gap: isMobile ? 32 : 64,
            alignItems: "center",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms", minWidth: 0 }}
          >
            <VerticalLayout gap={20}>
              <Text
                size="h2"
                fontFamily="sans"
                weight="bold"
                color="dark"
                letterSpacing="0.01em"
                style={{ textTransform: "uppercase" }}
              >
                Words that
                <br />
                <span style={{ color: "#4a000d" }}>stay with them.</span>
              </Text>

              <HorizontalLayout gap={10} wrap>
                {TESTIMONIALS.map((item, idx) => {
                  const isSelected = idx === selectedIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      data-cursor="SWITCH"
                      className={`${styles.pillBtn} ${
                        isSelected ? styles.pillBtnActive : ""
                      }`}
                      onClick={() => handleSelectTestimonial(idx)}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          {/* Stacked Shuffle Card Deck with Typewriter Effect */}
          <div
            className={`reveal-right ${styles.deckContainer}`}
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <div className={styles.deckBackCardTwo} aria-hidden="true" />
            <div className={styles.deckBackCardOne} aria-hidden="true" />

            {previous && (
              <div
                key={`out-${shuffleKey}`}
                className={`${styles.cardFace} ${styles.cardFront} ${styles.cardShuffleOut}`}
                aria-hidden="true"
              >
                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  mainAxisSize="max"
                  gap={12}
                  wrap
                >
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.2em"
                    style={{ textTransform: "uppercase" }}
                  >
                    {previous.roleLabel}
                  </Text>
                  <span className={styles.kpiTag}>{previous.kpi}</span>
                </HorizontalLayout>

                <Spacer height={22} />

                <Text
                  size="h3"
                  fontFamily="sans"
                  weight="semibold"
                  color="dark"
                  style={{ lineHeight: "1.45", minHeight: isMobile ? 104 : 112 }}
                >
                  {previous.quote}
                </Text>

                <Spacer height={24} />

                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  wrap
                  gap={8}
                  mainAxisSize="max"
                >
                  <Text size="caption" weight="semibold" color="primary">
                    — {previous.author}
                  </Text>
                </HorizontalLayout>
              </div>
            )}

            <div
              key={`in-${shuffleKey}`}
              data-cursor="NEXT"
              role="button"
              tabIndex={0}
              onClick={handleShuffleNext}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleShuffleNext();
                }
              }}
              className={`${styles.cardFace} ${styles.cardFront} ${
                shuffleKey > 0 ? styles.cardShuffleIn : ""
              }`}
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
                gap={12}
                wrap
              >
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.2em"
                  style={{ textTransform: "uppercase" }}
                >
                  {active.roleLabel}
                </Text>

                <span className={styles.kpiTag}>{active.kpi}</span>
              </HorizontalLayout>

              <Spacer height={22} />

              <Text
                size="h3"
                fontFamily="sans"
                weight="semibold"
                color="dark"
                style={{ lineHeight: "1.45", minHeight: isMobile ? 104 : 112 }}
              >
                {typedQuote}
                <span className={styles.typeCaret}>|</span>
              </Text>

              <Spacer height={24} />

              <HorizontalLayout
                justify="space-between"
                align="center"
                wrap
                gap={8}
                mainAxisSize="max"
              >
                <Text size="caption" weight="semibold" color="primary">
                  — {active.author}
                </Text>
                <Text size="caption" fontFamily="sans" color="neutral_600">
                  {timerPaused ? "Paused · Click to shuffle →" : "Click to shuffle & pause →"}
                </Text>
              </HorizontalLayout>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
