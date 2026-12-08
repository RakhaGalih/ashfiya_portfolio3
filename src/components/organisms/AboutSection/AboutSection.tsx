import { useState } from "react";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { CountUpText } from "../../molecules/InfoItem/InfoItem";
import styles from "./AboutSection.module.css";

interface AnnotationKey {
  id: "curious" | "research" | "insights" | "stories";
  note: string;
}

const ANNOTATIONS: AnnotationKey[] = [
  {
    id: "curious",
    note: "I read footnotes, BPS tables, and customer reviews the same way—looking for what everyone else skipped.",
  },
  {
    id: "research",
    note: "S-2 Manajemen at Telkom University · Excel, SPSS, SmartPLS & EViews.",
  },
  {
    id: "insights",
    note: "Whether it's 306 survey respondents or 8,593 F&B producers, data is only useful once it makes sense to people.",
  },
  {
    id: "stories",
    note: "80 GoodStats articles · 23.3K Hooapyn engagements · 3 national competition podiums.",
  },
];

export function AboutSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeNote, setActiveNote] = useState<AnnotationKey["id"]>("curious");

  const currentNote =
    ANNOTATIONS.find((a) => a.id === activeNote) ?? ANNOTATIONS[0];

  return (
    <section
      id="about"
      ref={ref}
      style={{
        backgroundColor: "var(--cream)",
        padding: isMobile ? "84px 20px" : "140px 36px",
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
            01 / ABOUT
          </Text>
        </HorizontalLayout>

        <Spacer height={isMobile ? 36 : 56} />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "1.12fr 0.88fr",
            gap: isMobile ? 44 : 64,
            alignItems: "center",
          }}
        >
          {/* Left: Smooth Annotated Bio */}
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={28}>
              <p
                style={{
                  margin: 0,
                  fontFamily: "var(--font-sans)",
                  fontSize: isMobile ? "24px" : "34px",
                  lineHeight: 1.44,
                  letterSpacing: "-0.02em",
                  color: "#1d1012",
                  fontWeight: 500,
                }}
              >
                “A{" "}
                <span
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveNote("curious")}
                  onFocus={() => setActiveNote("curious")}
                  onClick={() => setActiveNote("curious")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("curious");
                  }}
                  className={`${styles.phraseBtn} ${activeNote === "curious" ? styles.phraseBtnActive : ""
                    }`}
                >
                  curious
                </span>
                ,{" "}
                <span
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveNote("research")}
                  onFocus={() => setActiveNote("research")}
                  onClick={() => setActiveNote("research")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("research");
                  }}
                  className={`${styles.phraseBtn} ${activeNote === "research" ? styles.phraseBtnActive : ""
                    }`}
                >
                  research-driven problem solver
                </span>{" "}
                who enjoys exploring complex information,{" "}
                <span
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveNote("insights")}
                  onFocus={() => setActiveNote("insights")}
                  onClick={() => setActiveNote("insights")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("insights");
                  }}
                  className={`${styles.phraseBtn} ${activeNote === "insights" ? styles.phraseBtnActive : ""
                    }`}
                >
                  uncovering insights
                </span>
                , and translating them into{" "}
                <span
                  role="button"
                  tabIndex={0}
                  onMouseEnter={() => setActiveNote("stories")}
                  onFocus={() => setActiveNote("stories")}
                  onClick={() => setActiveNote("stories")}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") setActiveNote("stories");
                  }}
                  className={`${styles.phraseBtn} ${activeNote === "stories" ? styles.phraseBtnActive : ""
                    }`}
                >
                  meaningful stories, strategies, and solutions
                </span>
                .”
              </p>

              {/* Smoothly Animated Note Card */}
              <div key={currentNote.id} className={styles.noteCard}>
                <Text size="body" color="dark" style={{ lineHeight: "1.65" }}>
                  {currentNote.note}
                </Text>
              </div>
            </VerticalLayout>
          </div>

          {/* Right: Clean 2x2 KPI Highlights */}
          <div
            className={`reveal-right ${styles.kpiGrid}`}
            style={{ ["--reveal-delay" as string]: "220ms" }}
          >
            <div className={styles.kpiItem}>
              <div className={styles.kpiValue}>
                <CountUpText end={80} suffix="+" active={isVisible} delayMs={240} />
              </div>
              <div className={styles.kpiLabel}>Published Data Articles</div>
            </div>

            <div className={styles.kpiItem}>
              <div className={styles.kpiValue}>
                <CountUpText end={70} suffix="K+" active={isVisible} delayMs={300} />
              </div>
              <div className={styles.kpiLabel}>Organic Readers Reached</div>
            </div>

            <div className={styles.kpiItem}>
              <div className={styles.kpiValue}>
                <CountUpText
                  end={23.3}
                  decimals={1}
                  suffix="K"
                  active={isVisible}
                  delayMs={360}
                />
              </div>
              <div className={styles.kpiLabel}>Social Engagements (14 Days)</div>
            </div>

            <div className={styles.kpiItem}>
              <div className={styles.kpiValue}>
                <CountUpText end={3} active={isVisible} delayMs={420} />
              </div>
              <div className={styles.kpiLabel}>National Medalist</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
