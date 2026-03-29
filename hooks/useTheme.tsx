// hooks/useTheme.tsx
// ═══════════════════════════════════════════════════════
// THEME STORE — Light/Dark toggle + system preference
// Mirrors useAuth pattern. Persists in AsyncStorage.
// ═══════════════════════════════════════════════════════

import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { Appearance, ColorSchemeName } from "react-native";
import { themes } from "../constants/theme";

type ColorType = typeof themes.light | typeof themes.dark;

interface ThemeContextValue {
  theme: "light" | "dark";
  colors: ColorType;
  toggleTheme: () => Promise<void>;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [colors, setColors] = useState<ColorType>(themes.dark);

  // Load initial theme async
  useEffect(() => {
    const initTheme = async () => {
      try {
        const saved = (await AsyncStorage.getItem("theme")) as
          | "light"
          | "dark"
          | null;
        if (saved) {
          const newColors = themes[saved as keyof typeof themes];
          setTheme(saved);
          setColors(newColors);
          return;
        }
      } catch {
        // Ignore errors
      }

      // Fallback to system
      const systemTheme = Appearance.getColorScheme() as ColorSchemeName;
      const defaultTheme = systemTheme === "light" ? "light" : "dark";
      const newColors = themes[defaultTheme as keyof typeof themes];
      setTheme(defaultTheme);
      setColors(newColors);
    };
    initTheme();
  }, []);

  // Listen to system changes (unless manual override exists)
  useEffect(() => {
    let isMounted = true;
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      AsyncStorage.getItem("theme").then((saved) => {
        if (isMounted && !saved) {
          // Only follow system if no manual choice
          const sysTheme = colorScheme === "light" ? "light" : "dark";
          const newColors = themes[sysTheme as keyof typeof themes];
          setTheme(sysTheme);
          setColors(newColors);
        }
      });
    });
    return () => {
      isMounted = false;
      sub.remove();
    };
  }, []);

  const toggleTheme = async () => {
    const newTheme = theme === "light" ? "dark" : "light";
    const newColors = themes[newTheme as keyof typeof themes];
    setTheme(newTheme);
    setColors(newColors);
    try {
      await AsyncStorage.setItem("theme", newTheme);
    } catch {
      // Ignore
    }
  };

  return (
    <ThemeContext.Provider value={{ theme, colors, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
