import { useEffect, useState } from "react";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Text } from "../../atoms/display/Text/Text";

interface Props {
  label: string;
  value: React.ReactNode;
  align?: "left" | "center" | "right";
}

export const InfoItem = ({ label, value, align = "left" }: Props) => {
  const flexAlign =
    align === "center"
      ? "center"
      : align === "right"
        ? "flex-end"
        : "flex-start";

  return (
    <VerticalLayout gap="4px" align={flexAlign}>
      <Text size="label" color="neutral_600" align={align}>
        {label}
      </Text>
      <Text weight="semibold" color="dark" align={align}>
        {value}
      </Text>
    </VerticalLayout>
  );
};

interface CountUpTextProps {
  end: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
  durationMs?: number;
  delayMs?: number;
}

export function CountUpText({
  end,
  decimals = 0,
  prefix = "",
  suffix = "",
  active,
  durationMs = 1900,
  delayMs = 0,
}: CountUpTextProps) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!active) return;
    let rafId = 0;
    let delayTimer = 0;

    const startAnimation = () => {
      const start = performance.now();
      const step = (now: number) => {
        const progress = Math.min(1, (now - start) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        setVal(end * eased);
        if (progress < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          setVal(end);
        }
      };
      rafId = requestAnimationFrame(step);
    };

    if (delayMs > 0) {
      delayTimer = window.setTimeout(startAnimation, delayMs);
    } else {
      startAnimation();
    }

    return () => {
      window.clearTimeout(delayTimer);
      cancelAnimationFrame(rafId);
    };
  }, [active, end, durationMs, delayMs]);

  const formatted = decimals > 0 ? val.toFixed(decimals) : Math.round(val);
  return (
    <span style={{ fontVariantNumeric: "tabular-nums" }}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
