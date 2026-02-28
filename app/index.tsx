import { Image } from "expo-image";
import { Platform, StyleSheet } from "react-native";

import { HelloWave } from "@/components/hello-wave";
import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Link, useRouter } from "expo-router";
import { useAuth } from "./_auth";

export default function HomeScreen() {
  const auth = useAuth();
  const router = useRouter();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#A1CEDC", dark: "#1D3D47" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">
          Welcome
          {auth.user ? `, ${auth.user.firstName || auth.user.email}` : ""}!
        </ThemedText>
        <HelloWave />
        {!auth.user ? (
          <ThemedView style={styles.authLinks}>
            <ThemedText
              type="defaultSemiBold"
              style={styles.link}
              onPress={() => router.push("/login")}
            >
              Log in
            </ThemedText>
            <ThemedText
              type="defaultSemiBold"
              style={styles.link}
              onPress={() => router.push("/register")}
            >
              Register
            </ThemedText>
          </ThemedView>
        ) : null}
      </ThemedView>

      {auth.user ? (
        <ThemedView style={styles.userProfileContainer}>
          <ThemedView style={styles.profileHeader}>
            <ThemedText type="title">Welcome Back!</ThemedText>
            <HelloWave />
          </ThemedView>

          <ThemedView style={styles.profileCard}>
            {auth.user.profilePhoto ? (
              <Image
                source={{ uri: auth.user.profilePhoto }}
                style={styles.profileImage}
              />
            ) : null}
            <ThemedView style={styles.profileInfo}>
              <ThemedText type="defaultSemiBold" style={styles.profileName}>
                {auth.user.firstName} {auth.user.lastName}
              </ThemedText>
              <ThemedText style={styles.profileEmail}>
                {auth.user.email}
              </ThemedText>
            </ThemedView>
          </ThemedView>

          <ThemedView style={styles.actionContainer}>
            <ThemedText
              style={styles.logoutButton}
              onPress={() => {
                auth.logout();
                router.replace("/");
              }}
            >
              Log Out
            </ThemedText>
          </ThemedView>
        </ThemedView>
      ) : (
        <ThemedView style={styles.authContainer}>
          <ThemedView style={styles.authHeader}>
            <ThemedText type="title">Welcome!</ThemedText>
            <HelloWave />
          </ThemedView>
          <ThemedText style={styles.authSubtitle}>
            Get started by creating an account or signing in
          </ThemedText>
          <ThemedView style={styles.authButtonContainer}>
            <ThemedText
              style={styles.authButton}
              onPress={() => router.push("/register")}
            >
              Create Account
            </ThemedText>
            <ThemedText
              style={[styles.authButton, styles.authButtonSecondary]}
              onPress={() => router.push("/login")}
            >
              Sign In
            </ThemedText>
          </ThemedView>
        </ThemedView>
      )}

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 1: Try it</ThemedText>
        <ThemedText>
          Edit <ThemedText type="defaultSemiBold">app/index.tsx</ThemedText> to
          see changes. Press{" "}
          <ThemedText type="defaultSemiBold">
            {Platform.select({
              ios: "cmd + d",
              android: "cmd + m",
              web: "F12",
            })}
          </ThemedText>{" "}
          to open developer tools.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Step 2: Explore</ThemedText>
          </Link.Trigger>
          <Link.Preview />
        </Link>
        <ThemedText>{`Tap the Explore tab to learn more about what's included in this starter app.`}</ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Step 3: Get a fresh start</ThemedText>
        <ThemedText>
          {`When you're ready, run `}
          <ThemedText type="defaultSemiBold">npm run reset-project</ThemedText>
          {` to get a fresh `}
          <ThemedText type="defaultSemiBold">app</ThemedText> directory. This
          will move the current{" "}
          <ThemedText type="defaultSemiBold">app</ThemedText> to{" "}
          <ThemedText type="defaultSemiBold">app-example</ThemedText>.
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    justifyContent: "space-between",
  },
  authLinks: {
    flexDirection: "row",
    gap: 12,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
  userProfileContainer: {
    flex: 1,
  },
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  profileCard: {
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    padding: 16,
    marginBottom: 24,
    alignItems: "center",
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileInfo: {
    alignItems: "center",
  },
  profileName: {
    fontSize: 20,
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    color: "#666",
  },
  actionContainer: {
    alignItems: "center",
  },
  logoutButton: {
    color: "#0066cc",
    fontWeight: "600",
    fontSize: 16,
    textDecorationLine: "underline",
  },
  authContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 24,
  },
  authHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  authSubtitle: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
  authButtonContainer: {
    gap: 12,
    width: "100%",
  },
  authButton: {
    backgroundColor: "#0066cc",
    color: "#fff",
    padding: 16,
    borderRadius: 8,
    fontWeight: "600",
    fontSize: 16,
    textAlign: "center",
    overflow: "hidden",
  },
  authButtonSecondary: {
    backgroundColor: "#f0f0f0",
    color: "#0066cc",
    borderWidth: 1,
    borderColor: "#0066cc",
  },
  link: {
    color: "#0066cc",
    fontWeight: "600",
  },
});
