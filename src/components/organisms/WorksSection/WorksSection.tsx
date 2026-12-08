import { useState } from "react";
import {
  ASSETS,
  CASE_STUDIES,
  GOODSTATS_PROFILE_URL,
  type CaseStudy,
} from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { CountUpText, InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";
import styles from "./WorksSection.module.css";

interface WorksSectionProps {
  onSelectCase: (item: CaseStudy) => void;
}

interface EditorialProjectCard {
  id: string;
  caseId: string;
  topLeftTag: string;
  topRightBadge: string;
  kicker: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imagePosition?: string;
  imageFit?: "cover" | "contain";
  wide?: boolean;
}

const OTHER_PROJECTS: EditorialProjectCard[] = [
  {
    id: "disakerja-fortex",
    caseId: "disakerja-fortex",
    topLeftTag: "UI/UX COMPETITION // 2025",
    topRightBadge: "2ND PLACE",
    kicker: "JUARA II · FORTEX 5.0 NATIONAL WINNER",
    title: "DISAKERJA — FORTEX 5.0",
    subtitle: "Disability Employment Research, Interviews & App Prototype",
    imageSrc: ASSETS.competitions[0].src,
    imagePosition: "center 22%",
  },
  {
    id: "business-pitch-2023",
    caseId: "business-pitch-2023",
    topLeftTag: "BUSINESS PITCH // 2023",
    topRightBadge: "2ND PLACE",
    kicker: "JUARA II · BUSINESS PITCHING DEMO",
    title: "OUR PRIORITY — BUSINESS PITCH",
    subtitle: "Problem Analysis, App Prototyping & Live Pitch Narrative",
    imageSrc: ASSETS.competitions[1].src,
    imagePosition: "center 22%",
  },
  {
    id: "ncc-essay-2026",
    caseId: "ncc-essay-2026",
    topLeftTag: "ANALYTICAL ESSAY // 2026",
    topRightBadge: "3RD PLACE",
    kicker: "BRONZE MEDALIST · NUSANTARA CREATIVE COMP.",
    title: "BLOCKCHAIN ESSAY — NCC",
    subtitle: "Conceptual Research, Process Flowchart & Narrative Writing",
    imageSrc: ASSETS.competitions[2].src,
    imagePosition: "center 22%",
  },
  {
    id: "lecture-quant-research",
    caseId: "lecture-quant-research",
    topLeftTag: "ACADEMIC RESEARCH // S-2",
    topRightBadge: "N = 306",
    kicker: "EXCEL · SPSS · SMARTPLS · EVIEWS",
    title: "QUANTITATIVE RESEARCH PROJECTS",
    subtitle: "Generational Cohort Path Analysis & Academic Paper Writing",
    imageSrc: ASSETS.research[0].src,
    imagePosition: "center top",
  },
  {
    id: "ima-kpi-system",
    caseId: "ima-kpi-system",
    topLeftTag: "ORGANIZATION SYSTEM // 2025",
    topRightBadge: "40 STAFF · 6 DIVISIONS",
    kicker: "IMA SC TELKOM UNIVERSITY · QUARTERLY SCORECARD",
    title: "BUILD KPI SYSTEM — IMA SC TELKOM",
    subtitle: "End-to-End Performance Evaluation Dashboard Managed Every 3 Months",
    imageSrc: ASSETS.kpi.src,
    imagePosition: "center top",
  },
];

export function WorksSection({ onSelectCase }: WorksSectionProps) {
  const { isMobile } = useBreakpoint();
  const { ref: headRef, isVisible: headVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: hooapynRef, isVisible: hooapynVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: goodstatsRef, isVisible: goodstatsVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>();

  const [activeReel, setActiveReel] = useState(1);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);
  const [articleIdx, setArticleIdx] = useState(0);

  const hooapynCase = CASE_STUDIES[0];
  const goodstatsCase = CASE_STUDIES[1];
  const currentArticle = ASSETS.articles[articleIdx];

  const textAlign = isMobile ? "center" : "left";
  const layoutAlign = isMobile ? "center" : "flex-start";
  const rowJustify = isMobile ? "center" : "flex-start";

  return (
    <section id="works">
      {/* TOP HALF — CREAM BACKGROUND (Hooapyn + GoodStats) */}
      <div
        style={{
          backgroundColor: "var(--cream)",
          padding: isMobile ? "84px 20px 64px" : "136px 36px 88px",
        }}
      >
        <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        {/* Header Reveal */}
        <div
          ref={headRef}
          className={`reveal-block ${headVisible ? "is-visible" : ""}`}
        >
          <HorizontalLayout
            justify={isMobile ? "center" : "space-between"}
            align="center"
            wrap
            gap={10}
            mainAxisSize="max"
          >
            <Text
              size="overline"
              color="primary"
              letterSpacing="0.24em"
              align={textAlign}
              style={{ textTransform: "uppercase" }}
            >
              03 / SELECTED WORKS
            </Text>
            <Text
              size="caption"
              fontFamily="sans"
              color="neutral_600"
              align={textAlign}
            >
              Play Reels below the phones or click any project
            </Text>
          </HorizontalLayout>
        </div>

        {/* FEATURE 01 — HOOAPYN */}
        <div
          ref={hooapynRef}
          className={`reveal-block ${hooapynVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.88fr 1.12fr",
            gap: isMobile ? 32 : 48,
            alignItems: "center",
            padding: isMobile ? "44px 0" : "72px 0",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  01 · SOCIAL COPY
                </Text>
                <StatusBadge variant="success">
                  {hooapynCase.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {hooapynCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 420 }}
              >
                {hooapynCase.summary}
              </Text>

              <Grid columns={2} gap={18} scrollDirection="none">
                <InfoItem
                  label="2-Week Engagements"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={23.3}
                      decimals={1}
                      suffix="K"
                      active={hooapynVisible}
                    />
                  }
                />
                <InfoItem
                  label="Content Produced"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={10}
                      prefix="> "
                      suffix=" Pieces"
                      active={hooapynVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(hooapynCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>

                <a
                  href="https://www.instagram.com/reel/DfTV3NLz_FQ/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineLinkBtn}
                >
                  Open Instagram ↗
                </a>
              </HorizontalLayout>
            </VerticalLayout>
          </div>

          {/* Fanned Smartphone Mockups on Desktop / Centered Single Phone Switcher on Mobile */}
          <div
            className={`reveal-right ${styles.fanContainer}`}
            style={{ ["--reveal-delay" as string]: "260ms" }}
          >
            {isMobile && (
              <HorizontalLayout gap={8} justify="center" wrap>
                {ASSETS.sosmed.slice(0, 3).map((post, idx) => {
                  const selected = activeReel === idx;
                  return (
                    <button
                      key={post.id}
                      type="button"
                      onClick={() => {
                        setActiveReel(idx);
                        setPlayingReelId(null);
                      }}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "999px",
                        backgroundColor: selected ? "#4a000d" : "#faf6f0",
                        color: selected ? "#faf6f0" : "#4a000d",
                        border: "1.5px solid #4a000d",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                        transition: "all 0.25s ease",
                      }}
                    >
                      Reel 0{idx + 1}
                    </button>
                  );
                })}
              </HorizontalLayout>
            )}

            {ASSETS.sosmed.slice(0, 3).map((post, idx) => {
              if (isMobile && activeReel !== idx) return null;
              const colPosClass =
                idx === 0
                  ? styles.phoneColLeft
                  : idx === 1
                    ? styles.phoneColCenter
                    : styles.phoneColRight;
              const isPlaying = playingReelId === post.id;

              return (
                <div
                  key={post.id}
                  className={`${styles.phoneColumn} ${colPosClass} ${
                    activeReel === idx ? styles.phoneColActive : ""
                  } ${isPlaying ? styles.phoneColPlaying : ""}`}
                  onMouseEnter={() => setActiveReel(idx)}
                >
                  <div
                    className={styles.phoneFrame}
                    data-cursor="OPEN"
                    onClick={() => onSelectCase(hooapynCase)}
                  >
                    <div className={styles.phoneScreen}>
                      <div className={styles.dynamicIsland} />

                      {isPlaying && post.videoSrc ? (
                        <video
                          src={post.videoSrc}
                          poster={post.src}
                          controls
                          autoPlay
                          playsInline
                          loop
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            backgroundColor: "#140507",
                          }}
                        />
                      ) : (
                        <Image
                          src={post.src}
                          alt={post.hook}
                          width="100%"
                          height="100%"
                          fit="cover"
                          skeleton={false}
                        />
                      )}

                      <div className={styles.homeIndicator} />
                    </div>
                  </div>

                  {/* Play Button BELOW Phone */}
                  <div className={styles.phoneActions}>
                    {post.videoSrc && (
                      <button
                        type="button"
                        className={styles.playUnderBtn}
                        onClick={() =>
                          setPlayingReelId(isPlaying ? null : post.id)
                        }
                      >
                        {isPlaying ? "■ Stop" : "▶ Play Reel"}
                      </button>
                    )}
                    {post.igUrl && (
                      <a
                        href={post.igUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.igLinkPill}
                      >
                        IG ↗
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* FEATURE 02 — GOODSTATS */}
        <div
          ref={goodstatsRef}
          className={`reveal-block ${goodstatsVisible ? "is-visible" : ""}`}
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "0.95fr 1.05fr",
            gap: isMobile ? 32 : 56,
            alignItems: "center",
            padding: isMobile ? "44px 0" : "72px 0",
          }}
        >
          <div
            className="reveal-left"
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            <div
              className={styles.articleCard}
              data-cursor="FLIP"
              onClick={() =>
                setArticleIdx((prev) => (prev + 1) % ASSETS.articles.length)
              }
            >
              <HorizontalLayout
                justify="space-between"
                align="center"
                mainAxisSize="max"
                gap={8}
              >
                <Text size="overline" color="primary" letterSpacing="0.16em">
                  CLIP 0{articleIdx + 1} / 0{ASSETS.articles.length}
                </Text>

                <button
                  type="button"
                  className={styles.flipPillBtn}
                  onClick={(e) => {
                    e.stopPropagation();
                    setArticleIdx((prev) => (prev + 1) % ASSETS.articles.length);
                  }}
                >
                  Click to Flip Clip ↻
                </button>
              </HorizontalLayout>

              <Spacer height={14} />

              <div
                key={currentArticle.src}
                className={styles.articlePortraitStage}
                style={{ animation: "fadeIn 0.25s ease-out" }}
              >
                <Image
                  src={currentArticle.src}
                  alt={currentArticle.title}
                  width="100%"
                  height="100%"
                  fit="contain"
                  skeleton={false}
                />
              </div>

              <Spacer height={14} />
              <Text size="caption" color="neutral_700" align="center">
                {currentArticle.caption}
              </Text>
              <Spacer height={8} />
              <div style={{ textAlign: "center" }}>
                <ClickableText
                  size="caption"
                  weight="semibold"
                  color="primary"
                  href={currentArticle.url}
                  target="_blank"
                  onClick={(e) => e.stopPropagation()}
                >
                  Visit Dilla on GoodStats ↗
                </ClickableText>
              </div>
            </div>
          </div>

          <div
            className="reveal-right"
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <VerticalLayout gap={18} align={layoutAlign}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text size="overline" color="primary" letterSpacing="0.18em">
                  02 · DATA JOURNALISM
                </Text>
                <StatusBadge variant="success">
                  {goodstatsCase.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h1"
                fontFamily="serif"
                weight="bold"
                color="dark"
                align={textAlign}
              >
                {goodstatsCase.title}
              </Text>

              <Text
                size="body"
                color="neutral_700"
                align={textAlign}
                style={{ maxWidth: 440 }}
              >
                {goodstatsCase.summary}
              </Text>

              <Grid columns={3} gap={14} scrollDirection="none">
                <InfoItem
                  label="Published"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={80}
                      suffix=" Articles"
                      active={goodstatsVisible}
                    />
                  }
                />
                <InfoItem
                  label="Readers"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={70}
                      suffix="K+"
                      active={goodstatsVisible}
                    />
                  }
                />
                <InfoItem
                  label="Peak Views"
                  align={textAlign}
                  value={
                    <CountUpText
                      end={14}
                      suffix="K"
                      active={goodstatsVisible}
                    />
                  }
                />
              </Grid>

              <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
                <Button
                  variant="primary"
                  color="primary"
                  onClick={() => onSelectCase(goodstatsCase)}
                  style={{ borderRadius: "999px", padding: "11px 24px" }}
                >
                  <HorizontalLayout gap={8} align="center">
                    <span>View Case &amp; Full Images</span>
                    <Icon icon="arrowRight" size={15} color="white" />
                  </HorizontalLayout>
                </Button>

                <a
                  href={GOODSTATS_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.outlineLinkBtn}
                >
                  GoodStats Profile ↗
                </a>
              </HorizontalLayout>
            </VerticalLayout>
          </div>
        </div>

        </div>
      </div>

      {/* BOTTOM HALF — MAROON BACKGROUND (Competitions, Research & Systems) */}
      <div
        style={{
          background: "linear-gradient(180deg, #4a000d 0%, #300008 100%)",
          padding: isMobile ? "72px 20px 84px" : "108px 36px 128px",
          color: "var(--cream)",
        }}
      >
        <div
          ref={gridRef}
          className={`reveal-block ${gridVisible ? "is-visible" : ""}`}
          style={{ maxWidth: 1120, margin: "0 auto" }}
        >
          <HorizontalLayout
            justify={isMobile ? "center" : "space-between"}
            align={isMobile ? "center" : "baseline"}
            wrap
            gap={10}
            mainAxisSize="max"
          >
            <Text
              size="overline"
              color="gold"
              letterSpacing="0.24em"
              align={textAlign}
              style={{ textTransform: "uppercase" }}
            >
              04 / COMPETITIONS, RESEARCH &amp; SYSTEMS
            </Text>
            <Text size="caption" color="neutral_300" align={textAlign}>
              Click any project card to open full case study
            </Text>
          </HorizontalLayout>

          <Spacer height={28} />

          <div className={styles.projectCardGrid}>
            {OTHER_PROJECTS.map((proj, idx) => {
              const matchedCase = CASE_STUDIES.find((c) => c.id === proj.caseId);
              return (
                <div
                  key={proj.id}
                  className={`reveal-stagger ${styles.projectCardItem}`}
                  style={{ ["--reveal-delay" as string]: `${idx * 90}ms` }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    data-cursor="OPEN"
                    className={styles.projectCard}
                    onClick={() => matchedCase && onSelectCase(matchedCase)}
                    onKeyDown={(e) => {
                      if ((e.key === "Enter" || e.key === " ") && matchedCase) {
                        e.preventDefault();
                        onSelectCase(matchedCase);
                      }
                    }}
                  >
                    {/* Visual Background */}
                    <div className={styles.projectCardMedia}>
                      <img
                        src={proj.imageSrc}
                        alt={proj.title}
                        className={styles.projectCardImg}
                        style={{
                          objectPosition: proj.imagePosition ?? "center center",
                        }}
                      />
                    </div>

                    {/* Top Meta Bar */}
                    <div className={styles.projectCardTop}>
                      <span className={styles.projectTopTag}>
                        {proj.topLeftTag}
                      </span>
                      <span className={styles.projectTopBadge}>
                        {proj.topRightBadge}
                      </span>
                    </div>

                    {/* Deep Maroon Editorial Gradient Overlay */}
                    <div className={styles.projectCardShade} aria-hidden="true" />

                    {/* Bottom Info + Arrow */}
                    <div className={styles.projectCardBottom}>
                      <div className={styles.projectCardMeta}>
                        <span className={styles.projectCardKicker}>
                          {proj.kicker}
                        </span>
                        <h3 className={styles.projectCardTitle}>{proj.title}</h3>
                        <p className={styles.projectCardSubtitle}>
                          {proj.subtitle}
                        </p>
                      </div>

                      <span className={styles.projectCardArrow} aria-hidden="true">
                        ↗
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
