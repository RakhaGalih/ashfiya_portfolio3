import { useState } from "react";
import { CONTACT_INFO, PROFILE } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { useScrollReveal } from "../../../hooks/useScrollReveal";
import { Button } from "../../atoms/controls/Button/Button";
import { TextArea } from "../../atoms/controls/TextArea/TextArea";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { TextField } from "../../molecules/Textfield/TextField";
import styles from "./FooterSection.module.css";

function InstagramLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function LinkedInLogo() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function FooterSection() {
  const { isMobile } = useBreakpoint();
  const { ref, isVisible } = useScrollReveal<HTMLElement>();
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [projectTopic, setProjectTopic] = useState("");
  const [message, setMessage] = useState("");
  const [copiedNotice, setCopiedNotice] = useState(false);

  const handleComposeBrief = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `[Ashfiya Portfolio] ${projectTopic || "Copywriting Inquiry"}`
    );
    const body = encodeURIComponent(
      `Hi Dilla,\n\nName: ${senderName || "-"}\nTopic: ${projectTopic || "-"}\n\n${message || "I'd like to discuss a writing project."}`
    );
    window.location.href = `mailto:${CONTACT_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    const formatted = `Hi Dilla! (${senderName || "Client"})\nProject: ${projectTopic || "Copywriting"}\nNotes: ${message || "Let's collaborate."}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2600);
    } catch {
      setCopiedNotice(true);
      setTimeout(() => setCopiedNotice(false), 2600);
    }
  };

  return (
    <footer
      id="contact"
      ref={ref}
      style={{
        background: "linear-gradient(180deg, #4a000d 0%, #260006 100%)",
        color: "var(--cream)",
      }}
    >
      <div
        style={{
          padding: isMobile ? "72px 20px 34px" : "116px 36px 48px",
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
            06 / CONTACT
          </Text>
          <Text size="caption" fontFamily="sans" color="neutral_300">
            Bandung · Remote
          </Text>
        </HorizontalLayout>

        <Spacer height={isMobile ? 36 : 56} />

        <Grid columns={isMobile ? 1 : 2} gap={isMobile ? 36 : 64} scrollDirection="none">
          {/* Left Column + Social Logos + Aligned CV Button */}
          <div
            className="reveal-left"
            style={{
              ["--reveal-delay" as string]: "80ms",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 28,
            }}
          >
            <VerticalLayout gap={20} justify="flex-start">
              <div
                className="reveal-stagger"
                style={{ ["--reveal-delay" as string]: "100ms" }}
              >
                <Text
                  size="display"
                  fontFamily="serif"
                  weight="bold"
                  color="cream"
                  letterSpacing="0.01em"
                  style={{ lineHeight: "1.04", textTransform: "uppercase" }}
                >
                  Got a story
                  <br />
                  <span style={{ color: "#e6c38d" }}>
                    worth telling?
                  </span>
                </Text>
              </div>

              <div
                className="reveal-stagger"
                style={{ ["--reveal-delay" as string]: "180ms" }}
              >
                <Text size="body" color="neutral_300" style={{ maxWidth: 400 }}>
                  Open for copywriting, social campaigns, and research-backed
                  writing.
                </Text>
              </div>

              <div
                className="reveal-stagger"
                style={{ ["--reveal-delay" as string]: "250ms" }}
              >
                <HorizontalLayout gap={10} wrap>
                  <a
                    href={CONTACT_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                    aria-label="Instagram @dashfiya_"
                  >
                    <InstagramLogo />
                    <span>{CONTACT_INFO.instagramHandle}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                    aria-label="LinkedIn Dilla Agustin"
                  >
                    <LinkedInLogo />
                    <span>{CONTACT_INFO.linkedinLabel}</span>
                  </a>
                  <a
                    href={CONTACT_INFO.goodstatsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.socialPill}
                  >
                    <Icon icon="externalLink" size={14} color="cream" />
                    <span>{CONTACT_INFO.goodstatsLabel}</span>
                  </a>
                </HorizontalLayout>
              </div>
            </VerticalLayout>

            <div
              className="reveal-stagger"
              style={{ ["--reveal-delay" as string]: "290ms" }}
            >
              <a
                href={CONTACT_INFO.cvUrl}
                download="CV-Dilla-Agustin-Nurul-Ashfiya.pdf"
                className={styles.cvDownloadBtn}
                data-cursor="CV"
              >
                <Icon icon="download" size={16} color="primary_dark" />
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Right Column: 3D Flip Envelope */}
          <div
            className={`reveal-right ${styles.envelopeWrap}`}
            style={{ ["--reveal-delay" as string]: "200ms" }}
          >
            <div
              className={`${styles.envelopeFlipper} ${
                envelopeOpen ? styles.envelopeFlipperOpen : ""
              }`}
            >
              {/* Front Face: Sealed Envelope */}
              <div
                className={`${styles.face} ${styles.frontFace}`}
                style={{ pointerEvents: envelopeOpen ? "none" : "auto" }}
              >
                <div
                  className={styles.sealedCard}
                  data-cursor="OPEN"
                  onClick={() => setEnvelopeOpen(true)}
                >
                  <div className={styles.envelopeFlap} />
                  <Spacer height={22} />
                  <Text
                    size="overline"
                    color="primary"
                    letterSpacing="0.22em"
                    align="center"
                    style={{ textTransform: "uppercase" }}
                  >
                    SAY HI
                  </Text>
                  <div className={styles.waxSeal}>A</div>
                  <Text
                    size="h2"
                    fontFamily="serif"
                    weight="bold"
                    color="primary"
                    align="center"
                  >
                    Send a Brief
                  </Text>
                  <Spacer height={18} />
                  <Button
                    type="button"
                    variant="primary"
                    color="primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setEnvelopeOpen(true);
                    }}
                    style={{
                      borderRadius: "999px",
                      padding: "11px 26px",
                      margin: "0 auto",
                    }}
                  >
                    Open Envelope →
                  </Button>
                </div>
              </div>

              {/* Back Face: Unfolded Collaboration Letter */}
              <div
                className={`${styles.face} ${styles.backFace}`}
                style={{ pointerEvents: envelopeOpen ? "auto" : "none" }}
              >
                <div className={styles.unfoldedLetter}>
                  <HorizontalLayout
                    justify="space-between"
                    align="center"
                    mainAxisSize="max"
                  >
                    <Text size="h3" fontFamily="serif" weight="bold" color="primary">
                      Dear Ashfiya,
                    </Text>
                    <Button
                      type="button"
                      variant="primary"
                      color="primary"
                      onClick={() => setEnvelopeOpen(false)}
                      style={{
                        borderRadius: "999px",
                        padding: "7px 16px",
                      }}
                    >
                      Flip &amp; Fold ↺
                    </Button>
                  </HorizontalLayout>

                  <Spacer height={14} />

                  <form onSubmit={handleComposeBrief}>
                    <VerticalLayout gap={12} fullWidth>
                      <TextField
                        label="Name / Brand"
                        placeholder="Your name"
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        backgroundColor="white"
                      />

                      <TextField
                        label="Project"
                        placeholder="Social copy, article, brand story..."
                        value={projectTopic}
                        onChange={(e) => setProjectTopic(e.target.value)}
                        backgroundColor="white"
                      />

                      <VerticalLayout gap={4} fullWidth>
                        <Text size="label" weight="semibold" color="dark">
                          Notes
                        </Text>
                        <TextArea
                          rows={4}
                          placeholder="Short brief or timeline..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          backgroundColor="white"
                          fullWidth
                        />
                      </VerticalLayout>

                      <HorizontalLayout gap={10} wrap align="center">
                        <Button
                          type="submit"
                          variant="primary"
                          color="primary"
                          style={{ borderRadius: "999px", padding: "11px 22px" }}
                        >
                          <HorizontalLayout gap={8} align="center">
                            <Icon icon="message" size={16} color="white" />
                            <span>Send Email</span>
                          </HorizontalLayout>
                        </Button>

                        <Button
                          type="button"
                          variant="outline"
                          color="primary"
                          onClick={handleCopyBrief}
                          style={{ borderRadius: "999px", padding: "11px 18px" }}
                        >
                          {copiedNotice ? "Copied!" : "Copy Brief"}
                        </Button>
                      </HorizontalLayout>
                    </VerticalLayout>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </Grid>

        <Spacer height={56} />

        <div className={styles.footerBottom}>
          <Text size="caption" color="neutral_400">
            © 2026 {PROFILE.fullName}
          </Text>

          <Text size="h2" fontFamily="script" color="gold">
            {PROFILE.motto}
          </Text>
        </div>
        </div>
      </div>
    </footer>
  );
}
