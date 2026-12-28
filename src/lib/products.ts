export const SWITCH_VARIANTS = [
  {
    color: "Green",
    src: "/images/switch-green.webp",
    width: 800,
    height: 335,
  },
  {
    color: "Blue",
    src: "/images/switch-blue.webp",
    width: 800,
    height: 348,
  },
  {
    color: "Black",
    src: "/images/switch-black.webp",
    width: 800,
    height: 292,
  },
  {
    color: "Silver",
    src: "/images/switch-silver.webp",
    width: 800,
    height: 436,
  },
] as const;

export type SwitchVariant = (typeof SWITCH_VARIANTS)[number];
export type SwitchColor = SwitchVariant["color"];

export const PRODUCT_NAME = "BMNP Mechanical Auto Cut-Off Switch";

export function getSwitchVariant(color: string): SwitchVariant {
  return (
    SWITCH_VARIANTS.find((variant) => variant.color === color) ??
    SWITCH_VARIANTS[0]
  );
}
