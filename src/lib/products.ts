export const SWITCH_VARIANTS = [
  {
    color: "Green",
    swatch: "#2a7b4f",
    src: "/images/switch-green.webp",
    width: 800,
    height: 335,
  },
  {
    color: "Blue",
    swatch: "#1d6cb8",
    src: "/images/switch-blue.webp",
    width: 800,
    height: 348,
  },
  {
    color: "Black",
    swatch: "#1f262d",
    src: "/images/switch-black.webp",
    width: 800,
    height: 292,
  },
  {
    color: "Silver",
    swatch: "#c7cfd6",
    src: "/images/switch-silver.webp",
    width: 800,
    height: 436,
  },
] as const;

export type SwitchVariant = (typeof SWITCH_VARIANTS)[number];
export type SwitchColor = SwitchVariant["color"];

export const PRODUCT_NAME = "BMNP Mechanical Auto Cut-Off Switch";
export const PRODUCT_PRICE_INR = 299;

export function formatPriceInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function getSwitchVariant(color: string): SwitchVariant {
  return (
    SWITCH_VARIANTS.find((variant) => variant.color === color) ??
    SWITCH_VARIANTS[0]
  );
}
