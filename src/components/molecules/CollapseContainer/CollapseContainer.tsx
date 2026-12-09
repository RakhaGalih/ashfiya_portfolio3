import { useState } from "react";
import Container from "../../atoms/display/Container/Container";
import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Text } from "../../atoms/display/Text/Text";
import { Icon } from "../../atoms/display/Icon/Icon";
import { InteractionWrapper } from "../../atoms/controls/InteractionWrapper/InteractionWrapper";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";
import type { ICON_DATA } from "../../../data/iconData";
import type { COLORS } from "../../../styles/colors";

type CollapseContainerProps = {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  icon?: keyof typeof ICON_DATA;
  leftIcon?: keyof typeof ICON_DATA;
  defaultOpen?: boolean;
  backgroundColor?: keyof typeof COLORS;
  borderColor?: keyof typeof COLORS;
};

export const CollapseContainer = ({
  title,
  subtitle,
  children,
  icon = "chevronDown",
  leftIcon,
  defaultOpen = false,
  backgroundColor = "white",
  borderColor = "neutral_300",
}: CollapseContainerProps) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <Container
      flexDirection="column"
      padding="xl"
      borderRadius={16}
      backgroundColor={backgroundColor}
      borderColor={borderColor}
      boxShadow="0 6px 24px rgba(74, 0, 13, 0.05)"
      width="100%"
      style={{ boxSizing: "border-box" }}
    >
      {/* HEADER */}
      <InteractionWrapper onClick={() => setIsOpen(!isOpen)}>
        <HorizontalLayout
          justify="space-between"
          align="center"
          mainAxisSize="max"
          gap={16}
        >
          {/* LEFT */}
          <HorizontalLayout gap={14} align="center">
            {leftIcon && <Icon icon={leftIcon} size={20} color="primary" />}
            <VerticalLayout gap={2}>
              <Text size="h4" fontFamily="sans" color="dark">
                {title}
              </Text>
              {subtitle && (
                <Text size="caption" color="neutral_600">
                  {subtitle}
                </Text>
              )}
            </VerticalLayout>
          </HorizontalLayout>

          {/* RIGHT */}
          <Icon
            icon={icon}
            size={20}
            color="primary"
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.22s ease",
              flexShrink: 0,
            }}
          />
        </HorizontalLayout>
      </InteractionWrapper>

      {/* CONTENT */}
      {isOpen && (
        <VerticalLayout fullWidth>
          <Spacer height={16} />
          <Container
            boxShadow="none"
            borderRadius={0}
            borderWidth={0}
            height={1}
            backgroundColor="neutral_300"
            padding="none"
          />
          <Spacer height={16} />
          {children}
        </VerticalLayout>
      )}
    </Container>
  );
};
