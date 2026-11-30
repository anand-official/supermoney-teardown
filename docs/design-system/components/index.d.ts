// Supermoney (super.money app) — component bundle types.
// Documentation only: these previews are static HTML + CSS, not a React
// component library. Use these shapes to build the equivalent component in
// your own stack; `cls` gives the exact class names bundle.css defines.

export interface SupermoneyBundle {
  version: number;
  namespace: "Supermoney";

  /** Class-name constants, e.g. cls.btnPrimary === "sm-btn sm-btn--primary button". */
  cls: {
    btn: string;
    btnPrimary: string;
    btnBrand: string;
    btnOutline: string;
    btnDisabled: string;
    chip: string;
    avatar: string;
    iconTile: string;
    listRow: string;
    quickTile: string;
    paymentRow: string;
    bankTile: string;
    heroCard: string;
    sheet: string;
    tabbar: string;
  };

  /** Rupee formatting used by every amount in Payment history / Rewards. */
  formatINR(amount: number): string;

  /** Passing substitutes for the two real tokens that fail WCAG contrast. */
  accessibleReplacements: {
    "gray-400": string;
    cashback: string;
  };
}

declare global {
  interface Window {
    Supermoney: SupermoneyBundle;
  }
}

// ---- Component prop shapes (documentation, not enforced) ----

/** Atoms/Button — one primary action per screen uses variant "primary". */
export interface ButtonProps {
  label: string;
  variant: "primary" | "brand" | "outline" | "disabled";
  /** Render on top of an indigo gradient card (adds a translucent "glass" look). */
  onIndigo?: boolean;
}

/** Atoms/Chip — a small status or fee label. */
export interface ChipProps {
  label: string;
  tone: "cashback" | "fee" | "category" | "pill";
}

/** Atoms/Avatar — initial-letter tile; pick a tone per contact/merchant, not per type. */
export interface AvatarProps {
  initial: string;
  tone: "blue" | "pink";
}

/** Molecules/PaymentRow — one row in Payment history. */
export interface PaymentRowProps {
  avatarInitial: string;
  avatarTone: "blue" | "pink";
  title: string;
  dateTime: string;
  category?: string;
  amount: number;
  direction: "credit" | "debit" | "failed";
  cashback?: number;
}

/** Organisms/HeroStatCard — superLoans and Rewards headline card. */
export interface HeroStatCardProps {
  eyebrowTop: string;
  figure: string;
  eyebrowBottom: string;
  features: { label: string; sub: string }[];
}

/** Organisms/TabBar — always exactly 5 items in this app. */
export interface TabBarProps {
  items: string[];
  activeIndex: number;
}
