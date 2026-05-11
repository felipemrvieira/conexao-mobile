export const typographyScale = {
  display: {
    fontSize: 32,
    lineHeight: 40,
    fontWeight: "700",
  },
  headline: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "700",
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: "400",
  },
  label: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: "600",
  },
} as const;

export type TypographyVariant = keyof typeof typographyScale;
