// constants/theme.ts
// ═══════════════════════════════════════════════════════
// DESIGN SYSTEM — Light/Dark themes.
// Import colors via useTheme().colors.*
// ═══════════════════════════════════════════════════════

export const themes = {
  light: {
    // Canvas
    bg: "#FAFAFA",
    bgCard: "rgba(0,0,0,0.03)",

    // Glass surfaces (subtle on light)
    glass: "rgba(255,255,255,0.70)",
    glassInput: "rgba(255,255,255,0.85)",

    // Brand violet (same)
    orange: "#7C3AED",
    orangeLight: "#9F7AEA",
    orangePale: "rgba(124,58,237,0.10)",
    orangeGlow: "rgba(124,58,237,0.18)",

    // Borders
    border: "rgba(0,0,0,0.08)",
    borderOrange: "rgba(124,58,237,0.50)",
    borderError: "rgba(255,80,80,0.65)",

    // Text
    textPrimary: "#1A1A1A",
    textSecondary: "#6B7280",
    textError: "#EF4444",
    textOrange: "#7C3AED",

    white: "#FFFFFF",
    black: "#000000",
  },
  dark: {
    // Canvas (existing)
    bg: "#000000",
    bgCard: "rgba(124,58,237,0.06)",

    // Glass surfaces
    glass: "rgba(255,255,255,0.05)",
    glassInput: "rgba(255,255,255,0.07)",

    // Brand violet
    orange: "#7C3AED",
    orangeLight: "#9F7AEA",
    orangePale: "rgba(124,58,237,0.10)",
    orangeGlow: "rgba(124,58,237,0.18)",

    // Borders
    border: "rgba(255,255,255,0.08)",
    borderOrange: "rgba(124,58,237,0.50)",
    borderError: "rgba(255,80,80,0.65)",

    // Text
    textPrimary: "#EDE8E1",
    textSecondary: "#6E6560",
    textError: "#FF4F4F",
    textOrange: "#7C3AED",

    white: "#FFFFFF",
    black: "#000000",
  },
} as const;

export const Fonts = {
  // Swap "Georgia" with "Playfair Display" after adding via expo-font
  display: "Georgia",
  // Swap "System" with "DM Sans" for a refined body typeface
  body: "System",
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 36,
  xxl: 52,
} as const;

export const Radii = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  full: 9999,
} as const;

export const Shadow = {
  card: {
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.55,
    shadowRadius: 32,
    elevation: 14,
  },
  orange: {
    shadowColor: "#7C3AED",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 8,
  },
} as const;

export const Colors = themes.dark;
