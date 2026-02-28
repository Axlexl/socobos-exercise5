import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import {
    ScrollView,
    StyleSheet,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { useAuth } from "./_auth";

interface RegisterForm {
  email: string;
  password: string;
  confirmPassword: string;
}

export default function RegisterScreen() {
  const {
    control,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterForm>();
  const router = useRouter();
  const auth = useAuth();
  const [registerError, setRegisterError] = useState<string | null>(null);

  // if user is already logged in when this screen mounts, send them where they belong
  useEffect(() => {
    if (auth.user) {
      if (!auth.user.firstName || !auth.user.lastName) {
        router.replace("/setup-account");
      } else {
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        router.replace(auth.user.homepageRedirect?.trim() || "/");
      }
    }
  }, []);

  const inputColor = useThemeColor({}, "text");
  const placeholderColor = useThemeColor(
    { light: "#888", dark: "#aaa" },
    "text",
  );
  const inputBgColor = useThemeColor(
    { light: "#fff", dark: "#444" },
    "background",
  );
  const primary = useThemeColor({}, "tint");

  const onSubmit = (data: RegisterForm) => {
    if (data.password !== data.confirmPassword) {
      setRegisterError("Passwords do not match");
      return;
    }
    const success = auth.register(data.email, data.password);
    if (success) {
      router.replace("/setup-account");
    } else {
      setRegisterError("Unable to register (maybe an account already exists)");
    }
  };

  const passwordValue = watch("password");

  return (
    <ThemedView style={styles.outer}>
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.center}>
          <ThemedView
            style={[
              styles.card,
              {
                backgroundColor: useThemeColor(
                  { light: "#fff", dark: "#111" },
                  "background",
                ),
                borderWidth: 1,
                borderColor: useThemeColor(
                  { light: "#e0e0e0", dark: "#222" },
                  "background",
                ),
              },
            ]}
          >
            <ThemedView style={[styles.header, { backgroundColor: primary }]}>
              <ThemedText style={[styles.title, { color: "#fff" }]}>
                Create Account
              </ThemedText>
              <ThemedText style={[styles.subtitle, { color: "#f0f0f0" }]}>
                Join us and complete your profile
              </ThemedText>
            </ThemedView>

            {registerError && (
              <ThemedView style={styles.errorContainer}>
                <ThemedText style={styles.error}>{registerError}</ThemedText>
              </ThemedView>
            )}

            <View style={styles.formInner}>
              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>Email</ThemedText>
                <Controller
                  control={control}
                  name="email"
                  rules={{
                    required: "Email is required",
                    pattern: {
                      value: /^[^@ ]+@[^@ ]+\.[^@ .]{2,}$/,
                      message: "Invalid email address",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.email && styles.inputError,
                        { color: inputColor, backgroundColor: inputBgColor },
                      ]}
                      placeholder="Enter your email"
                      placeholderTextColor={placeholderColor}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  )}
                />
                {errors.email && (
                  <ThemedText style={styles.errorText}>
                    {errors.email.message}
                  </ThemedText>
                )}
              </View>

              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>Password</ThemedText>
                <Controller
                  control={control}
                  name="password"
                  rules={{
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.password && styles.inputError,
                        { color: inputColor, backgroundColor: inputBgColor },
                      ]}
                      placeholder="Enter a password (min 6 characters)"
                      placeholderTextColor={placeholderColor}
                      secureTextEntry
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  )}
                />
                {errors.password && (
                  <ThemedText style={styles.errorText}>
                    {errors.password.message}
                  </ThemedText>
                )}
              </View>

              <View style={styles.fieldContainer}>
                <ThemedText style={styles.label}>Confirm Password</ThemedText>
                <Controller
                  control={control}
                  name="confirmPassword"
                  rules={{
                    required: "Please confirm your password",
                    validate: (val) =>
                      val === passwordValue || "Passwords must match",
                  }}
                  render={({ field: { onChange, onBlur, value } }) => (
                    <TextInput
                      style={[
                        styles.input,
                        errors.confirmPassword && styles.inputError,
                        { color: inputColor, backgroundColor: inputBgColor },
                      ]}
                      placeholder="Confirm your password"
                      placeholderTextColor={placeholderColor}
                      secureTextEntry
                      onBlur={onBlur}
                      onChangeText={onChange}
                      value={value}
                    />
                  )}
                />
                {errors.confirmPassword && (
                  <ThemedText style={styles.errorText}>
                    {errors.confirmPassword.message}
                  </ThemedText>
                )}
              </View>

              <TouchableOpacity
                style={[styles.primaryButton, { backgroundColor: primary }]}
                onPress={handleSubmit(onSubmit)}
                activeOpacity={0.85}
              >
                <ThemedText style={styles.primaryButtonText}>
                  Create Account
                </ThemedText>
              </TouchableOpacity>
            </View>
          </ThemedView>

          <ThemedView style={styles.footer}>
            <ThemedText style={styles.footerText}>
              Already have an account?{" "}
            </ThemedText>
            <ThemedText
              style={[styles.link, { color: primary }]}
              onPress={() => router.push("/login")}
            >
              Sign in
            </ThemedText>
          </ThemedView>
        </View>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 32,
    alignItems: "center",
    paddingVertical: 16,
    borderRadius: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
  },
  formContainer: {
    gap: 16,
    marginBottom: 24,
  },
  fieldContainer: {
    gap: 8,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  inputError: {
    borderColor: "#ff4444",
  },
  errorContainer: {
    backgroundColor: "#ffebee",
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    borderLeftWidth: 4,
    borderLeftColor: "#c62828",
  },
  error: {
    color: "#c62828",
    fontWeight: "500",
  },
  errorText: {
    color: "#c62828",
    fontSize: 12,
    marginTop: 4,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
  },
  footerText: {
    fontSize: 14,
    color: "#666",
  },
  link: {
    color: "#0066cc",
    fontWeight: "600",
    fontSize: 14,
  },
  outer: { flex: 1 },
  container: {
    flexGrow: 1,
    paddingVertical: 32,
    paddingHorizontal: 20,
    justifyContent: "flex-start",
  },
  center: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
  },
  card: {
    borderRadius: 12,
    padding: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 2,
    marginTop: 14,
  },
  formInner: {
    width: "100%",
  },
  primaryButton: {
    backgroundColor: "#0a84ff",
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 6,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
});
