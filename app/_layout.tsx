// app/_layout.tsx
import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "../hooks/useAuth";
import { ThemeProvider, useTheme } from "../hooks/useTheme";

function NavigationGuard() {
  const { user, isNewUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const t = setTimeout(() => {
      if (!user) router.replace({ pathname: "/login" });
      else if (isNewUser) router.replace({ pathname: "/setup" } as any);
      else router.replace({ pathname: "/home" } as any);
    }, 0);
    return () => clearTimeout(t);
  }, [user, isNewUser, router]);

  return null;
}

function StatusBarContainer() {
  const { theme, colors } = useTheme();
  return (
    <StatusBar
      style={theme === "dark" ? "light" : "dark"}
      backgroundColor={colors.bg}
    />
  );
}

function ToggleButton() {
  const { theme, toggleTheme, colors } = useTheme();
  return (
    <TouchableOpacity
      style={[s.toggleBtn, { backgroundColor: colors.glass }]}
      onPress={toggleTheme}
      activeOpacity={0.7}
    >
      <Ionicons
        name={theme === "dark" ? "sunny-outline" : "moon-outline"}
        size={20}
        color={colors.textPrimary}
      />
    </TouchableOpacity>
  );
}

const s = StyleSheet.create({
  toggleBtn: {
    position: "absolute",
    top: 60,
    right: 20,
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1000,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
});

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <StatusBarContainer />
          <NavigationGuard />
          <View style={{ flex: 1 }}>
            <Stack screenOptions={{ headerShown: false }}>
              <ToggleButton />
            </Stack>
          </View>
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
