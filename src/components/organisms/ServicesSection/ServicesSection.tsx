import { useEffect, useState } from "react";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Text } from "../../atoms/display/Text/Text";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import styles from "./ServicesSection.module.css";

interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "chart" | "reel" | "search" | "sparkle" | "target" | "pitch";
}

const SERVICES: ServiceItem[] = [
  {
    id: "data-journalism",
    title: "Data Journalism",
    description:
      "Translating dense national datasets, BPS reports, and survey findings into clear, high-retention editorial stories.",
    icon: "chart",
  },
  {
    id: "fb-social-copy",
    title: "F&B Social Copy",
    description:
      "Scroll-stopping Reels scripts, carousel narratives, and playful Gen-Z brand voices tailored for food & beverage.",
    icon: "reel",
  },
  {
    id: "consumer-research",
    title: "Consumer Research",
    description:
      "Quantitative and qualitative synthesis using SPSS, SmartPLS, and stakeholder interviews to uncover sharp angles.",
    icon: "search",
  },
  {
    id: "brand-storytelling",
    title: "Brand Storytelling",
    description:
      "Shaping cohesive brand manifestos, editorial tone-of-voice guides, and human-centered narrative arcs.",
    icon: "sparkle",
  },
  {
    id: "campaign-strategy",
    title: "Campaign Strategy",
    description:
      "Aligning messaging pillars with measurable KPIs, content calendars, and multi-channel audience journeys.",
    icon: "target",
  },
  {
    id: "pitch-narrative",
    title: "Pitch Narrative",
    description:
      "Structuring persuasive competition decks, analytical essays, and executive proposals that win stakeholders.",
    icon: "pitch",
  },
];

function ServiceIcon({ type }: { type: ServiceItem["icon"] }) {
  switch (type) {
    case "chart":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 20h16" />
          <path d="M7 16v-5" />
          <path d="M12 16V8" />
          <path d="M17 16v-8" />
        </svg>
      );
    case "reel":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <path d="M7 4v16" />
          <path d="M17 4v16" />
          <path d="M3 12h18" />
          <path d="M3 8h4" />
          <path d="M3 16h4" />
          <path d="M17 8h4" />
          <path d="M17 16h4" />
        </svg>
      );
    case "search":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-3.5-3.5" />
        </svg>
      );
    case "sparkle":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z" />
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
        </svg>
      );
    case "target":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="8" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1.2" fill="currentColor" />
        </svg>
      );
    case "pitch":
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="12" rx="2" />
          <path d="M12 16v4" />
          <path d="M8 20h8" />
          <path d="M8 4V2" />
          <path d="M16 4V2" />
        </svg>
      );
  }
}

export function ServicesSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [activeId, setActiveId] = useState<string>(SERVICES[0].id);
  const [timerPaused, setTimerPaused] = useState(false);

  const activeIndex = Math.max(
    0,
    SERVICES.findIndex((s) => s.id === activeId)
  );
  const activeService = SERVICES[activeIndex];

  useEffect(() => {
    if (!isMobile || !isVisible || timerPaused) return;
    const timer = window.setInterval(() => {
      setActiveId((prev) => {
        const idx = SERVICES.findIndex((s) => s.id === prev);
        const nextIdx = (idx + 1) % SERVICES.length;
        return SERVICES[nextIdx].id;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isMobile, isVisible, timerPaused]);

  const handleMobileNext = () => {
    setTimerPaused(true);
    const nextIdx = (activeIndex + 1) % SERVICES.length;
    setActiveId(SERVICES[nextIdx].id);
  };

  const handleMobileSelect = (id: string) => {
    setTimerPaused(true);
    setActiveId(id);
  };

  return (
    <section
      id="services"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #4a000d 0%, #300008 100%)",
        padding: isMobile ? "84px 20px" : "128px 36px",
        color: "var(--cream)",
      }}
    >
      <div
        className={`reveal-block ${isVisible ? "is-visible" : ""}`}
        style={{ maxWidth: 1120, margin: "0 auto" }}
      >
        <Text
          size="overline"
          color="gold"
          letterSpacing="0.24em"
          style={{ textTransform: "uppercase" }}
        >
          02 / MY SERVICE
        </Text>

        <Spacer height={14} />

        <Text
          size="subtitle"
          fontFamily="sans"
          color="neutral_300"
          style={{ maxWidth: 540, lineHeight: "1.6", fontWeight: 400 }}
        >
          Blending analytical rigor with persuasive editorial craft across
          journalism, social campaigns, and brand strategy.
        </Text>

        <Spacer height={isMobile ? 28 : 40} />

        {isMobile ? (
          <div className={styles.mobileWrap}>
            <div
              key={activeService.id}
              role="button"
              tabIndex={0}
              className={`${styles.serviceCard} ${styles.serviceCardActive} ${styles.mobileCardAnim}`}
              onClick={handleMobileNext}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleMobileNext();
                }
              }}
            >
              <div className={styles.cardPattern} aria-hidden="true" />

              <div className={styles.iconBox}>
                <ServiceIcon type={activeService.icon} />
              </div>

              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{activeService.title}</h3>
                <p className={styles.cardDesc}>{activeService.description}</p>
              </div>
            </div>

            <div className={styles.mobileTabs} role="tablist" aria-label="Services">
              {SERVICES.map((service) => {
                const isActive = service.id === activeService.id;
                return (
                  <button
                    key={service.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.mobileTabBtn} ${
                      isActive ? styles.mobileTabBtnActive : ""
                    }`}
                    onClick={() => handleMobileSelect(service.id)}
                  >
                    {service.title}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className={styles.serviceGrid}>
            {SERVICES.map((service, idx) => {
              const isActive = activeId === service.id;
              return (
                <div
                  key={service.id}
                  className="reveal-stagger"
                  style={{ ["--reveal-delay" as string]: `${idx * 70}ms` }}
                >
                  <div
                    role="button"
                    tabIndex={0}
                    className={`${styles.serviceCard} ${
                      isActive ? styles.serviceCardActive : ""
                    }`}
                    onClick={() => setActiveId(service.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setActiveId(service.id);
                      }
                    }}
                  >
                    <div className={styles.cardPattern} aria-hidden="true" />

                    <div className={styles.iconBox}>
                      <ServiceIcon type={service.icon} />
                    </div>

                    <div className={styles.cardBody}>
                      <h3 className={styles.cardTitle}>{service.title}</h3>
                      <p className={styles.cardDesc}>{service.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
