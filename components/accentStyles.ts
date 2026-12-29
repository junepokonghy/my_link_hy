export type AccentColor =
  | "yellow"
  | "coral"
  | "blue"
  | "mint"
  | "lavender"
  | "surface";

export const accentBgMap: Record<AccentColor, string> = {
  yellow: "bg-[var(--accent-yellow)] text-[#0d0d0d]",
  coral: "bg-[var(--accent-coral)] text-[#0d0d0d]",
  blue: "bg-[var(--accent-blue)] text-[#0d0d0d]",
  mint: "bg-[var(--accent-mint)] text-[#0d0d0d]",
  lavender: "bg-[var(--accent-lavender)] text-[#0d0d0d]",
  surface: "bg-[var(--surface)] text-[var(--ink)]",
};

export const accentIconBgMap: Record<AccentColor, string> = {
  yellow: "bg-white text-[#0d0d0d]",
  coral: "bg-white text-[#0d0d0d]",
  blue: "bg-white text-[#0d0d0d]",
  mint: "bg-white text-[#0d0d0d]",
  lavender: "bg-white text-[#0d0d0d]",
  surface: "bg-[var(--accent-yellow)] text-[#0d0d0d]",
};
