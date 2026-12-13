import { useEffect, useRef, useState } from "react";
import { ASSETS, PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Stack } from "../../atoms/layouts/Stack/Stack";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { IconButton } from "../../molecules/IconButton/IconButton";
import styles from "./HeroCover.module.css";

const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Works", href: "#works" },
  { label: "Contact", href: "#contact" },
];

const ROTATING_ROLES = ["Copywriter", "Storyteller", "Researcher"];

const MARQUEE_TOKENS = [
  "Cum Laude Graduate",
  "Best Intern",
  "Copywriting",
  "Data Storytelling",
  "Consumer Research",
  "Brand Narrative",
  "Social Campaigns",
  "Editorial Strategy",
];

export function HeroCover({ revealed = true }: { revealed?: boolean }) {
  const { isMobile } = useBreakpoint();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [roleIndex, setRoleIndex] = useState(0);
  const [rolePaused, setRolePaused] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [navScrolled, setNavScrolled] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    if (rolePaused) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [rolePaused]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setNavScrolled(currentY > 40);

      if (currentY <= 40) {
        setNavVisible(true);
      } else if (currentY > lastScrollY.current + 6 && currentY > 80) {
        setNavVisible(false);
        setMobileMenuOpen(false);
      } else if (currentY < lastScrollY.current - 4) {
        setNavVisible(true);
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile || rolePaused) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTilt({ x: nx * 10, y: ny * 8 });
  };

  return (
    <>
      {/* SMART STICKY NAVIGATION (Hides on scroll down, reveals on scroll up) */}
      <nav
        className={`${styles.navBar} ${
          navScrolled ? styles.navBarScrolled : ""
        } ${!navVisible ? styles.navBarHidden : ""}`}
        style={
          navScrolled
            ? {
                backdropFilter: "blur(22px) saturate(160%)",
                WebkitBackdropFilter: "blur(22px) saturate(160%)",
              }
            : undefined
        }
        aria-label="Primary navigation"
      >
        <div className={styles.navInner}>
          {!isMobile ? (
            <HorizontalLayout
              justify="center"
              align="center"
              mainAxisSize="max"
              gap={16}
            >
              <HorizontalLayout gap={44} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="caption"
                    fontFamily="sans"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </HorizontalLayout>
            </HorizontalLayout>
          ) : !mobileMenuOpen ? (
            <HorizontalLayout
              justify="flex-end"
              align="center"
              mainAxisSize="max"
              gap={16}
            >
              <IconButton
                icon="menu"
                color="cream"
                size={18}
                padding="sm"
                aria-label="Open navigation menu"
                onClick={() => setMobileMenuOpen(true)}
                style={{
                  backgroundColor: "rgba(250, 246, 240, 0.1)",
                  border: "1px solid rgba(250, 246, 240, 0.25)",
                }}
              />
            </HorizontalLayout>
          ) : (
            <div className={styles.mobileMenuPanel}>
              <IconButton
                icon="close"
                color="cream"
                size={16}
                padding="sm"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  backgroundColor: "rgba(250, 246, 240, 0.1)",
                  border: "1px solid rgba(250, 246, 240, 0.25)",
                }}
              />
              <VerticalLayout gap={12} align="center">
                {NAV_ITEMS.map((item) => (
                  <ClickableText
                    key={item.href}
                    size="body"
                    fontFamily="sans"
                    weight="semibold"
                    color="cream"
                    className={styles.navLink}
                    onClick={() => scrollToSection(item.href)}
                  >
                    {item.label}
                  </ClickableText>
                ))}
              </VerticalLayout>
            </div>
          )}
        </div>
      </nav>

      <header
        className={styles.heroWrapper}
        id="top"
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div className={styles.heroGrain} />

      <div className={styles.inner}>

        {/* EDITORIAL MAGAZINE COVER STAGE */}
        <div className={styles.coverStage}>
          <Stack
            style={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 4,
                width: "100%",
                pointerEvents: "none",
              }}
            >
              <h1
                className={`${styles.scriptTitle} ${
                  revealed ? styles.scriptTitleVisible : ""
                }`}
              >
                {PROFILE.brandTitle}
              </h1>
            </div>

            <div
              className={styles.portraitWrap}
              style={{
                transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
              }}
            >
              {/* Portrait Arch Frame */}
              <div
                className={`${styles.portraitArch} ${
                  revealed ? styles.portraitArchVisible : ""
                }`}
              >
                <div className={styles.portraitCrop}>
                  <Image
                    src={ASSETS.portrait}
                    alt="Portrait of Dilla Agustin Nurul Ashfiya, Copywriter"
                    width="100%"
                    height="100%"
                    fit="cover"
                    objectPosition="center center"
                    skeleton={false}
                  />
                </div>
                <div className={styles.portraitVignette} />
                <div
                  className={`${styles.fullNameBottom} ${
                    revealed ? styles.fullNameBottomVisible : ""
                  }`}
                >
                  <Text
                    size="overline"
                    color="neutral_200"
                    letterSpacing="0.18em"
                    align="center"
                    style={{ textTransform: "uppercase" }}
                  >
                    {PROFILE.fullName}
                  </Text>
                </div>
              </div>

              {/* Rotating Role Subtitle beside Portrait (under "Portfolio") */}
              <div
                className={styles.roleSide}
                aria-live="polite"
                onMouseEnter={() => {
                  setRolePaused(true);
                  setTilt({ x: 0, y: 0 });
                }}
                onMouseLeave={() => setRolePaused(false)}
              >
                <span className={styles.rolePrefix}>a</span>
                <span
                  key={ROTATING_ROLES[roleIndex]}
                  className={styles.roleWord}
                >
                  {ROTATING_ROLES[roleIndex]}
                </span>
              </div>
            </div>
          </Stack>
        </div>
      </div>

      {/* KINETIC MARQUEE RIBBON — Continuously Moving */}
      <div className={styles.marqueeStrip}>
        <div className={styles.marqueeTrack}>
          {[
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
            ...MARQUEE_TOKENS,
          ].map((token, idx) => (
            <span key={`${token}-${idx}`} className={styles.marqueeItem}>
              <span>{token}</span>
              <span style={{ color: "#c99b56" }}>✦</span>
            </span>
          ))}
        </div>
      </div>
      </header>
    </>
  );
}
