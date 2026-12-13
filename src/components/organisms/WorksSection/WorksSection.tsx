import { useEffect, useState } from "react";
import {
  CASE_STUDIES,
  FEATURED_WORKS,
  OTHER_PROJECTS,
  type CaseStudy,
  type FeaturedArticle,
  type ReelAsset,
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
import { InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";
import styles from "./WorksSection.module.css";

interface WorksSectionProps {
  onSelectCase: (item: CaseStudy) => void;
}

function FeaturedReelsWork({
  index,
  caseStudy,
  reels,
  onSelectCase,
}: {
  index: number;
  caseStudy: CaseStudy;
  reels: ReelAsset[];
  onSelectCase: (item: CaseStudy) => void;
}) {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [activeReel, setActiveReel] = useState(1);
  const [playingReelId, setPlayingReelId] = useState<string | null>(null);

  const textAlign = isMobile ? "center" : "left";
  const layoutAlign = isMobile ? "center" : "flex-start";
  const rowJustify = isMobile ? "center" : "flex-start";

  return (
    <div
      ref={ref}
      className={`reveal-block ${isVisible ? "is-visible" : ""}`}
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
            <Text
              size="overline"
              color="primary"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              0{index} · {caseStudy.categoryLabel}
            </Text>
            <StatusBadge variant={caseStudy.badgeVariant}>
              {caseStudy.badgeText}
            </StatusBadge>
          </HorizontalLayout>

          <Text
            size="h1"
            fontFamily="sans"
            weight="bold"
            color="dark"
            align={textAlign}
          >
            {caseStudy.title}
          </Text>

          <Text
            size="body"
            color="neutral_700"
            align={textAlign}
            style={{ maxWidth: 420 }}
          >
            {caseStudy.summary}
          </Text>

          <Grid columns={2} gap={18} scrollDirection="none">
            {caseStudy.metrics.slice(0, 2).map((m) => (
              <InfoItem
                key={m.label}
                label={m.label}
                align={textAlign}
                value={m.value}
              />
            ))}
          </Grid>

          <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
            <Button
              variant="primary"
              color="primary"
              onClick={() => onSelectCase(caseStudy)}
              style={{ borderRadius: "999px", padding: "11px 24px" }}
            >
              <HorizontalLayout gap={8} align="center">
                <span>View Case</span>
                <Icon icon="arrowRight" size={15} color="white" />
              </HorizontalLayout>
            </Button>

            {caseStudy.externalUrl && (
              <a
                href={caseStudy.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.outlineLinkBtn}
              >
                {caseStudy.externalLabel ?? "Open Link ↗"}
              </a>
            )}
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
            {reels.slice(0, 3).map((post, idx) => {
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

        {reels.slice(0, 3).map((post, idx) => {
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
                onClick={() => onSelectCase(caseStudy)}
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
                        backgroundColor: "#0d0305",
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
  );
}

function FeaturedArticlesWork({
  index,
  caseStudy,
  articles,
  onSelectCase,
}: {
  index: number;
  caseStudy: CaseStudy;
  articles: FeaturedArticle[];
  onSelectCase: (item: CaseStudy) => void;
}) {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [articleIdx, setArticleIdx] = useState(0);
  const [timerPaused, setTimerPaused] = useState(false);

  useEffect(() => {
    if (!isVisible || timerPaused || articles.length <= 1) return;
    const timer = window.setInterval(() => {
      setArticleIdx((prev) => (prev + 1) % articles.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, [isVisible, timerPaused, articles.length]);

  const handleNextArticle = () => {
    setTimerPaused(true);
    setArticleIdx((prev) => (prev + 1) % articles.length);
  };

  const currentArticle = articles[articleIdx];
  const textAlign = isMobile ? "center" : "left";
  const layoutAlign = isMobile ? "center" : "flex-start";
  const rowJustify = isMobile ? "center" : "flex-start";

  return (
    <div
      ref={ref}
      className={`reveal-block ${isVisible ? "is-visible" : ""}`}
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
          onClick={handleNextArticle}
        >
          <HorizontalLayout
            justify="space-between"
            align="center"
            mainAxisSize="max"
            gap={8}
          >
            <Text size="overline" color="primary" letterSpacing="0.16em">
              CLIP 0{articleIdx + 1} / 0{articles.length}
            </Text>

            <button
              type="button"
              className={styles.flipPillBtn}
              onClick={(e) => {
                e.stopPropagation();
                handleNextArticle();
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
              Visit {caseStudy.title} ↗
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
            <Text
              size="overline"
              color="primary"
              letterSpacing="0.18em"
              style={{ textTransform: "uppercase" }}
            >
              0{index} · {caseStudy.categoryLabel}
            </Text>
            <StatusBadge variant={caseStudy.badgeVariant}>
              {caseStudy.badgeText}
            </StatusBadge>
          </HorizontalLayout>

          <Text
            size="h1"
            fontFamily="sans"
            weight="bold"
            color="dark"
            align={textAlign}
          >
            {caseStudy.title}
          </Text>

          <Text
            size="body"
            color="neutral_700"
            align={textAlign}
            style={{ maxWidth: 440 }}
          >
            {caseStudy.summary}
          </Text>

          <Grid columns={3} gap={14} scrollDirection="none">
            {caseStudy.metrics.slice(0, 3).map((m) => (
              <InfoItem
                key={m.label}
                label={m.label}
                align={textAlign}
                value={m.value}
              />
            ))}
          </Grid>

          <HorizontalLayout gap={12} align="center" wrap justify={rowJustify}>
            <Button
              variant="primary"
              color="primary"
              onClick={() => onSelectCase(caseStudy)}
              style={{ borderRadius: "999px", padding: "11px 24px" }}
            >
              <HorizontalLayout gap={8} align="center">
                <span>View Case &amp; Full Images</span>
                <Icon icon="arrowRight" size={15} color="white" />
              </HorizontalLayout>
            </Button>

            {caseStudy.externalUrl && (
              <a
                href={caseStudy.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.outlineLinkBtn}
              >
                {caseStudy.externalLabel ?? "Open Link ↗"}
              </a>
            )}
          </HorizontalLayout>
        </VerticalLayout>
      </div>
    </div>
  );
}

export function WorksSection({ onSelectCase }: WorksSectionProps) {
  const { isMobile } = useBreakpoint();
  const { ref: headRef, isVisible: headVisible } = useScrollReveal<HTMLDivElement>();
  const { ref: gridRef, isVisible: gridVisible } = useScrollReveal<HTMLDivElement>();

  const textAlign = isMobile ? "center" : "left";

  return (
    <section id="works">
      {/* TOP HALF — CREAM BACKGROUND (Featured Works) */}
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

          {FEATURED_WORKS.map((item, idx) =>
            item.reels ? (
              <FeaturedReelsWork
                key={item.key}
                index={idx + 1}
                caseStudy={item.caseStudy}
                reels={item.reels}
                onSelectCase={onSelectCase}
              />
            ) : item.articles ? (
              <FeaturedArticlesWork
                key={item.key}
                index={idx + 1}
                caseStudy={item.caseStudy}
                articles={item.articles}
                onSelectCase={onSelectCase}
              />
            ) : null
          )}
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
