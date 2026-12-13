import { useEffect, useState } from "react";
import type { CaseStudy } from "../../../data/portfolioData";
import { Icon } from "../../atoms/display/Icon/Icon";
import { AboutSection } from "../../organisms/AboutSection/AboutSection";
import { CaseStudyModal } from "../../organisms/CaseStudyModal/CaseStudyModal";
import { EditorialCursor } from "../../organisms/EditorialCursor/EditorialCursor";
import { FooterSection } from "../../organisms/FooterSection/FooterSection";
import { HeroCover } from "../../organisms/HeroCover/HeroCover";
import { PreloaderCurtain } from "../../organisms/PreloaderCurtain/PreloaderCurtain";
import { ServicesSection } from "../../organisms/ServicesSection/ServicesSection";
import { TestimonialsSection } from "../../organisms/TestimonialsSection/TestimonialsSection";
import { WorksSection } from "../../organisms/WorksSection/WorksSection";

export function EditorialPortfolioTemplate() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [curtainLifted, setCurtainLifted] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollBtnBottom, setScrollBtnBottom] = useState(24);
  const [hoverScrollBtn, setHoverScrollBtn] = useState(false);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setShowScrollTop(window.scrollY > 360);
      if (docHeight <= 0) {
        setScrollProgress(0);
        setScrollBtnBottom(24);
        return;
      }
      const distanceFromBottom = docHeight - window.scrollY;
      setScrollBtnBottom(Math.max(24, 110 - distanceFromBottom));
      setScrollProgress(Math.min(100, (window.scrollY / docHeight) * 100));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <main style={{ overflowX: "clip", maxWidth: "100%" }}>
      {/* Top Magazine Reading Progress Bar */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "3px",
          width: `${scrollProgress}%`,
          background: "linear-gradient(90deg, #8a0f25, #c99b56)",
          zIndex: 9990,
          transition: "width 0.1s linear",
          pointerEvents: "none",
        }}
      />

      <EditorialCursor />
      <PreloaderCurtain onComplete={() => setCurtainLifted(true)} />
      <HeroCover revealed={curtainLifted} />
      <AboutSection />
      <ServicesSection />
      <WorksSection onSelectCase={setSelectedCase} />
      <TestimonialsSection />
      <FooterSection />
      <CaseStudyModal
        item={selectedCase}
        onClose={() => setSelectedCase(null)}
      />

      {/* Yellow Floating Scroll-to-Top Button */}
      <button
        type="button"
        aria-label="Scroll back to top"
        data-cursor="TOP"
        onMouseEnter={() => setHoverScrollBtn(true)}
        onMouseLeave={() => setHoverScrollBtn(false)}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        style={{
          position: "fixed",
          bottom: scrollBtnBottom,
          right: 24,
          zIndex: 950,
          width: 48,
          height: 48,
          borderRadius: "50%",
          border: "2px solid #4a000d",
          backgroundColor: hoverScrollBtn ? "#f5c74c" : "#e6b333",
          color: "#2b0007",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          boxShadow: hoverScrollBtn
            ? "0 14px 32px rgba(43, 0, 7, 0.42)"
            : "0 10px 24px rgba(43, 0, 7, 0.28)",
          opacity: showScrollTop ? 1 : 0,
          transform: showScrollTop
            ? hoverScrollBtn
              ? "translateY(-4px) scale(1.06)"
              : "translateY(0) scale(1)"
            : "translateY(18px) scale(0.9)",
          pointerEvents: showScrollTop ? "auto" : "none",
          transition:
            "opacity 0.4s ease, transform 0.4s cubic-bezier(0.19, 1, 0.22, 1), background-color 0.25s ease",
        }}
      >
        <Icon icon="chevronUp" size={22} color="primary_dark" />
      </button>
    </main>
  );
}
