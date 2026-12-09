import { useEffect, useState } from "react";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import styles from "./ProcessSection.module.css";

const COPY_SWITCHES = [
  {
    id: "hooapyn",
    label: "Hooapyn F&B",
    rawLabel: "BRIEF",
    rawText: "Delivery-only toast near Telkom University. Need social content.",
    copyLabel: "THE HOOK",
    copyText: "“My therapist said: You should chase what you love.”",
    kpi: "23.3K engagements in 2 weeks",
  },
  {
    id: "goodstats",
    label: "GoodStats",
    rawLabel: "BPS DATA",
    rawText: "Average Indonesian worker wage in Feb 2025: Rp3.09 million/month.",
    copyLabel: "THE LEAD",
    copyText: "“Apa kabar dompet para buruh Indonesia di tahun 2025?”",
    kpi: "80 published articles · 70K+ readers",
  },
  {
    id: "disakerja",
    label: "DisaKerja",
    rawLabel: "RESEARCH",
    rawText: "Disability unemployment data + community interviews.",
    copyLabel: "OUTCOME",
    copyText: "Accessible job-matching flow built around real barriers.",
    kpi: "2nd Place · FORTEX 5.0 UI/UX (2025)",
  },
];

function useTypewriter(text: string, active: boolean, speedMs = 22) {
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

export function ProcessSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [selectedExample, setSelectedExample] = useState(0);
  const [flippedToBrief, setFlippedToBrief] = useState(false);

  const active = COPY_SWITCHES[selectedExample];
  const typedCopy = useTypewriter(active.copyText, isVisible && !flippedToBrief, 18);
  const typedRaw = useTypewriter(active.rawText, isVisible && flippedToBrief, 16);

  return (
    <section
      id="process"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #4a000d 0%, #300008 100%)",
        padding: isMobile ? "84px 20px" : "136px 36px",
        color: "var(--cream)",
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
            color="gold"
            letterSpacing="0.24em"
            style={{ textTransform: "uppercase" }}
          >
            02 / THE CRAFT
          </Text>
          <Text size="caption" fontFamily="sans" color="neutral_300">
            Raw brief to final line
          </Text>
        </HorizontalLayout>

        <Spacer height={isMobile ? 36 : 56} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.9fr 1.1fr",
            gap: isMobile ? 32 : 64,
            alignItems: "center",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={20}>
              <Text
                size="h1"
                fontFamily="sans"
                weight="bold"
                color="cream"
                letterSpacing="0.02em"
                style={{ textTransform: "uppercase" }}
              >
                Data first.{" "}
                <span style={{ color: "#e6c38d" }}>
                  Then the line.
                </span>
              </Text>

              <HorizontalLayout gap={10} wrap>
                {COPY_SWITCHES.map((ex, idx) => {
                  const isSelected = idx === selectedExample;
                  return (
                    <button
                      key={ex.id}
                      type="button"
                      data-cursor="SWITCH"
                      className={`${styles.pillBtn} ${
                        isSelected ? styles.pillBtnActive : ""
                      }`}
                      onClick={() => {
                        setSelectedExample(idx);
                        setFlippedToBrief(false);
                      }}
                    >
                      {ex.label}
                    </button>
                  );
                })}
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          {/* 3D Flip Card with Typewriter Effect */}
          <div
            className={`reveal-right ${styles.craftPerspective}`}
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <div
              data-cursor="FLIP"
              onClick={() => setFlippedToBrief((prev) => !prev)}
              className={`${styles.craftFlipper} ${
                flippedToBrief ? styles.craftFlipperFlipped : ""
              }`}
            >
              {/* FRONT FACE: FINAL COPY */}
              <div className={`${styles.craftFace} ${styles.craftFront}`}>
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
                    {active.copyLabel}
                  </Text>

                  <button
                    type="button"
                    className={styles.flipToggleBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlippedToBrief(true);
                    }}
                  >
                    Flip Card · See Brief ↺
                  </button>
                </HorizontalLayout>

                <Spacer height={22} />

                <Text
                  size="h2"
                  fontFamily="sans"
                  weight="semibold"
                  color="dark"
                  style={{ lineHeight: "1.35", minHeight: isMobile ? 84 : 96 }}
                >
                  {typedCopy}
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
                    {active.kpi}
                  </Text>
                  <Text size="caption" fontFamily="sans" color="neutral_600">
                    Click card to flip ↻
                  </Text>
                </HorizontalLayout>
              </div>

              {/* BACK FACE: RAW BRIEF */}
              <div className={`${styles.craftFace} ${styles.craftBack}`}>
                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  mainAxisSize="max"
                  gap={12}
                  wrap
                >
                  <Text
                    size="overline"
                    color="gold"
                    letterSpacing="0.2em"
                    style={{ textTransform: "uppercase" }}
                  >
                    {active.rawLabel}
                  </Text>

                  <button
                    type="button"
                    className={styles.flipToggleBtn}
                    onClick={(e) => {
                      e.stopPropagation();
                      setFlippedToBrief(false);
                    }}
                  >
                    Flip Card · See Copy ↻
                  </button>
                </HorizontalLayout>

                <Spacer height={22} />

                <Text
                  size="h2"
                  fontFamily="sans"
                  color="cream"
                  style={{ lineHeight: "1.38", minHeight: isMobile ? 84 : 96 }}
                >
                  {typedRaw}
                  <span className={styles.typeCaretGold}>|</span>
                </Text>

                <Spacer height={24} />

                <HorizontalLayout
                  justify="space-between"
                  align="center"
                  wrap
                  gap={8}
                  mainAxisSize="max"
                >
                  <Text size="caption" weight="semibold" color="gold">
                    {active.kpi}
                  </Text>
                  <Text size="caption" fontFamily="sans" color="neutral_300">
                    Click card to flip back ↻
                  </Text>
                </HorizontalLayout>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
