import { useEffect, useState } from "react";
import type { CaseStudy } from "../../../data/portfolioData";
import { useBreakpoint } from "../../../hooks/useBreakpoint";
import { Button } from "../../atoms/controls/Button/Button";
import { Container } from "../../atoms/display/Container/Container";
import { Image } from "../../atoms/display/Image/Image";
import { Text } from "../../atoms/display/Text/Text";
import { Grid } from "../../atoms/layouts/Grid/grid";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Chip } from "../../molecules/Chip/Chip";
import { IconButton } from "../../molecules/IconButton/IconButton";
import { InfoItem } from "../../molecules/InfoItem/InfoItem";
import { StatusBadge } from "../../molecules/StatusBadge/StatusBadge";

interface CaseStudyModalProps {
  item: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ item, onClose }: CaseStudyModalProps) {
  const { isMobile } = useBreakpoint();
  const [fullSizeImg, setFullSizeImg] = useState<{
    src: string;
    caption: string;
    igUrl?: string;
  } | null>(null);
  const [activeEmbedCode, setActiveEmbedCode] = useState<string | null>(null);
  const [imgState, setImgState] = useState<{ itemId: string; idx: number }>({
    itemId: "",
    idx: 0,
  });

  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (fullSizeImg) {
          setFullSizeImg(null);
        } else if (activeEmbedCode) {
          setActiveEmbedCode(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [item, fullSizeImg, activeEmbedCode, onClose]);

  if (!item) return null;

  const textAlign = isMobile ? "center" : "left";
  const layoutAlign = isMobile ? "center" : "flex-start";
  const rowJustify = isMobile ? "center" : "flex-start";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={() => {
        setFullSizeImg(null);
        setActiveEmbedCode(null);
        onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 1000,
        backgroundColor: "rgba(24, 3, 7, 0.78)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: isMobile ? "14px" : "28px",
        animation: "fadeIn 0.2s ease-out",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: "100%",
          maxWidth: 860,
          maxHeight: "90svh",
          overflowY: "auto",
          borderRadius: 14,
          backgroundColor: "var(--cream)",
          border: "1px solid var(--neutral-300)",
          boxShadow: "0 30px 90px rgba(0, 0, 0, 0.45)",
        }}
      >
        <div
          style={{
            position: "relative",
            background: "linear-gradient(135deg, #4a000d 0%, #2b0007 100%)",
            padding: isMobile ? "46px 20px 24px" : "28px 34px",
            color: "var(--cream)",
          }}
        >
          <HorizontalLayout
            justify={isMobile ? "center" : "space-between"}
            align={isMobile ? "center" : "flex-start"}
            gap={16}
            mainAxisSize="max"
          >
            <VerticalLayout gap={8} align={layoutAlign} fullWidth={isMobile}>
              <HorizontalLayout gap={10} align="center" wrap justify={rowJustify}>
                <Text
                  size="overline"
                  color="gold"
                  letterSpacing="0.2em"
                  align={textAlign}
                  style={{ textTransform: "uppercase" }}
                >
                  {item.categoryLabel}
                </Text>
                <StatusBadge variant={item.badgeVariant}>
                  {item.badgeText}
                </StatusBadge>
              </HorizontalLayout>

              <Text
                size="h2"
                fontFamily="sans"
                weight="bold"
                color="cream"
                align={textAlign}
              >
                {item.title}
              </Text>

              <Text size="label" color="neutral_300" align={textAlign}>
                {item.clientOrContext} · {item.timeframe}
              </Text>
            </VerticalLayout>

            <IconButton
              icon="close"
              color="cream"
              size={18}
              padding="sm"
              aria-label="Close case study"
              onClick={() => {
                setFullSizeImg(null);
                setActiveEmbedCode(null);
                onClose();
              }}
              style={{
                position: isMobile ? "absolute" : "static",
                top: isMobile ? 12 : undefined,
                right: isMobile ? 12 : undefined,
                backgroundColor: "rgba(250, 246, 240, 0.14)",
                border: "1px solid rgba(250, 246, 240, 0.28)",
                flexShrink: 0,
              }}
            />
          </HorizontalLayout>
        </div>

        <div style={{ padding: isMobile ? "22px 20px" : "30px 34px" }}>
          <VerticalLayout gap={24} fullWidth>
            {/* Visual Gallery — Single Item Carousel when > 1 image */}
            {item.images && item.images.length > 0 && (() => {
              const total = item.images.length;
              const currentIdx =
                imgState.itemId === item.id ? imgState.idx % total : 0;
              const img = item.images[currentIdx];
              const isPlaying =
                Boolean(img.videoSrc) && activeEmbedCode === img.videoSrc;

              const goPrev = () => {
                setActiveEmbedCode(null);
                setImgState({
                  itemId: item.id,
                  idx: (currentIdx - 1 + total) % total,
                });
              };

              const goNext = () => {
                setActiveEmbedCode(null);
                setImgState({
                  itemId: item.id,
                  idx: (currentIdx + 1) % total,
                });
              };

              return (
                <div
                  style={{
                    borderRadius: 10,
                    overflow: "hidden",
                    border: "1px solid #cbb8b4",
                    backgroundColor: "#f2ebe0",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    onClick={total > 1 && !isPlaying ? goNext : undefined}
                    title={total > 1 && !isPlaying ? "Tap to view next" : undefined}
                    style={{
                      position: "relative",
                      width: "100%",
                      height: isPlaying ? 420 : isMobile ? 280 : 340,
                      backgroundColor: isPlaying ? "#140507" : "#f2ebe0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      padding: isPlaying ? 0 : 8,
                      cursor: total > 1 && !isPlaying ? "pointer" : "default",
                    }}
                  >
                    {isPlaying && img.videoSrc ? (
                      <video
                        src={img.videoSrc}
                        poster={img.src}
                        controls
                        autoPlay
                        playsInline
                        loop
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          backgroundColor: "#140507",
                        }}
                      />
                    ) : (
                      <Image
                        key={img.src}
                        src={img.src}
                        alt={img.caption}
                        width="100%"
                        height="100%"
                        fit="contain"
                        skeleton={false}
                      />
                    )}
                  </div>

                  <div
                    style={{
                      padding: "10px 14px",
                      borderTop: "1px solid #e4d9cf",
                      backgroundColor: "#fcf9f5",
                    }}
                  >
                    <HorizontalLayout
                      justify={isMobile ? "center" : "space-between"}
                      align="center"
                      gap={10}
                      wrap
                      mainAxisSize="max"
                    >
                      <Text
                        size="caption"
                        color="neutral_700"
                        align={textAlign}
                        style={{ flex: isMobile ? "1 1 100%" : "1 1 180px" }}
                      >
                        {img.caption}
                      </Text>

                      <HorizontalLayout gap={6} align="center" justify={rowJustify} wrap>
                        {total > 1 && (
                          <>
                            <Button
                              type="button"
                              variant="outline"
                              color="primary"
                              onClick={goPrev}
                              style={{
                                padding: "6px 12px",
                                borderRadius: "999px",
                                fontSize: "12px",
                              }}
                            >
                              ← Prev
                            </Button>
                            <Text size="caption" weight="semibold" color="primary">
                              {currentIdx + 1} / {total}
                            </Text>
                            <Button
                              type="button"
                              variant="outline"
                              color="primary"
                              onClick={goNext}
                              style={{
                                padding: "6px 12px",
                                borderRadius: "999px",
                                fontSize: "12px",
                              }}
                            >
                              Next →
                            </Button>
                          </>
                        )}

                        {img.videoSrc && (
                          <Button
                            type="button"
                            variant="primary"
                            color="primary"
                            onClick={() =>
                              setActiveEmbedCode(
                                isPlaying ? null : img.videoSrc!
                              )
                            }
                            style={{
                              padding: "6px 12px",
                              borderRadius: "999px",
                              fontSize: "12px",
                            }}
                          >
                            {isPlaying ? "Close Video" : "▶ Play Reel"}
                          </Button>
                        )}

                        <Button
                          type="button"
                          variant="outline"
                          color="primary"
                          onClick={() => setFullSizeImg(img)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "999px",
                            fontSize: "12px",
                          }}
                        >
                          Full Size ⤢
                        </Button>

                        {img.igUrl && (
                          <a
                            href={img.igUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                              fontSize: "12px",
                              fontWeight: 600,
                              color: "#4a000d",
                              textDecoration: "none",
                              padding: "4px 6px",
                            }}
                          >
                            IG ↗
                          </a>
                        )}
                      </HorizontalLayout>
                    </HorizontalLayout>
                  </div>
                </div>
              );
            })()}

            <Container
              backgroundColor="cream_alt"
              borderColor="neutral_300"
              borderRadius={10}
              padding="lg"
              flexDirection="column"
              boxShadow="none"
              style={{ gap: 12 }}
            >
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.16em"
                align={textAlign}
              >
                {item.impactHeadline}
              </Text>
              <Grid columns={isMobile ? 2 : 4} gap={14} scrollDirection="none">
                {item.metrics.map((metric) => (
                  <InfoItem
                    key={metric.label}
                    label={metric.label}
                    value={metric.value}
                    align={textAlign}
                  />
                ))}
              </Grid>
            </Container>

            <Grid columns={isMobile ? 1 : 2} gap={22} scrollDirection="none">
              <VerticalLayout gap={6} align="flex-start">
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.16em"
                  align="left"
                >
                  CONTEXT
                </Text>
                <Text size="body" color="neutral_700" align="left">
                  {item.challenge}
                </Text>
              </VerticalLayout>

              <VerticalLayout gap={6} align="flex-start">
                <Text
                  size="overline"
                  color="primary"
                  letterSpacing="0.16em"
                  align="left"
                >
                  WHAT I DID
                </Text>
                <VerticalLayout gap={6} align="flex-start">
                  {item.process.map((step, index) => (
                    <HorizontalLayout
                      key={step}
                      gap={8}
                      align="flex-start"
                      justify="flex-start"
                    >
                      <Text size="caption" weight="bold" color="primary">
                        0{index + 1}.
                      </Text>
                      <Text size="small" color="neutral_700" align="left">
                        {step}
                      </Text>
                    </HorizontalLayout>
                  ))}
                </VerticalLayout>
              </VerticalLayout>
            </Grid>

            <VerticalLayout gap={10} fullWidth align={layoutAlign}>
              <Text
                size="overline"
                color="primary"
                letterSpacing="0.16em"
                align={textAlign}
              >
                COPY &amp; NOTES
              </Text>
              {item.copySnippets.map((snippet) => (
                <Container
                  key={snippet.label}
                  backgroundColor="white"
                  borderColor="neutral_300"
                  borderRadius={8}
                  padding="lg"
                  flexDirection="column"
                  boxShadow="none"
                  width="100%"
                  style={{
                    gap: 4,
                    borderLeft: isMobile ? undefined : "3px solid var(--primary)",
                    borderTop: isMobile ? "3px solid var(--primary)" : undefined,
                  }}
                >
                  <Text
                    size="caption"
                    weight="semibold"
                    color="primary"
                    align={textAlign}
                  >
                    {snippet.label}
                  </Text>
                  <Text
                    size="subtitle"
                    fontFamily="sans"
                    weight="medium"
                    color="dark"
                    align={textAlign}
                  >
                    “{snippet.text}”
                  </Text>
                  {snippet.note && (
                    <Text size="caption" color="neutral_600" align={textAlign}>
                      {snippet.note}
                    </Text>
                  )}
                </Container>
              ))}
            </VerticalLayout>

            <HorizontalLayout
              justify={isMobile ? "center" : "space-between"}
              align="center"
              wrap
              gap={12}
              mainAxisSize="max"
            >
              <HorizontalLayout gap={6} wrap justify={rowJustify}>
                {item.tags.map((tag) => (
                  <Chip key={tag} label={tag} variant="default" />
                ))}
              </HorizontalLayout>

              {item.externalUrl && (
                <a
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "10px 20px",
                    borderRadius: "999px",
                    backgroundColor: "#4a000d",
                    color: "#faf6f0",
                    fontSize: "13px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  {item.externalLabel ?? "Visit Link ↗"}
                </a>
              )}
            </HorizontalLayout>
          </VerticalLayout>
        </div>
      </div>

      {/* FULL SIZE IMAGE LIGHTBOX */}
      {fullSizeImg && (
        <div
          onClick={(e) => {
            e.stopPropagation();
            setFullSizeImg(null);
          }}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1100,
            backgroundColor: "rgba(15, 0, 3, 0.92)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 20,
            gap: 14,
            animation: "fadeIn 0.2s ease-out",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "94vw",
              maxHeight: "82svh",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              src={fullSizeImg.src}
              alt={fullSizeImg.caption}
              style={{
                maxWidth: "100%",
                maxHeight: "82svh",
                objectFit: "contain",
                borderRadius: 8,
                boxShadow: "0 24px 64px rgba(0, 0, 0, 0.6)",
              }}
            />
          </div>

          <HorizontalLayout gap={16} align="center" wrap justify="center">
            <Text size="small" color="cream">
              {fullSizeImg.caption}
            </Text>
            <Button
              type="button"
              variant="primary"
              color="primary"
              onClick={(e) => {
                e.stopPropagation();
                setFullSizeImg(null);
              }}
              style={{
                border: "1px solid #c99b56",
                borderRadius: "999px",
                padding: "9px 20px",
              }}
            >
              Close Full Size ✕
            </Button>
          </HorizontalLayout>
        </div>
      )}
    </div>
  );
}
