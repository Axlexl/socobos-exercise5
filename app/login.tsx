import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, StyleSheet, TextInput } from "react-native";
import { useAuth } from "./_auth";

interface LoginForm {
  email: string;
  password: string;
}

export default function LoginScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>();
  const router = useRouter();
  const auth = useAuth();
  const [loginError, setLoginError] = useState<string | null>(null);

  useEffect(() => {
    if (auth.user) {
      // already logged in
      router.replace("/");
    }
  }, [auth.user, router]);

  const inputColor = useThemeColor({}, "text");
  const placeholderColor = useThemeColor(
    { light: "#888", dark: "#aaa" },
    "text",
  );
  const inputBgColor = useThemeColor(
    { light: "#fff", dark: "#444" },
    "background",
  );

  const onSubmit = (data: LoginForm) => {
    const success = auth.login(data.email, data.password);
    if (success) {
      // if profile isn't finished redirect to setup
      if (!auth.user?.firstName || !auth.user?.lastName) {
        router.replace("/setup-account");
        return;
      }
      const redirectTo = auth.user?.homepageRedirect?.trim() || "/";
      // type narrowing for router allowed paths
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      router.replace(redirectTo);
    } else {
      setLoginError("Invalid credentials or account does not exist");
    }
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Login</ThemedText>
      {loginError ? (
        <ThemedText style={styles.error}>{loginError}</ThemedText>
      ) : null}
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
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Email"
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
        <ThemedText style={styles.error}>{errors.email.message}</ThemedText>
      )}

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
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Password"
            placeholderTextColor={placeholderColor}
            secureTextEntry
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.password && (
        <ThemedText style={styles.error}>{errors.password.message}</ThemedText>
      )}

      <Button title="Log in" onPress={handleSubmit(onSubmit)} />
      <ThemedView style={styles.footer}>
        <ThemedText>Don&apos;t have an account?</ThemedText>
        <ThemedText
          style={styles.link}
          onPress={() => router.push("/register")}
        >
          Register
        </ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 16,
    textAlign: "center",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 4,
    padding: 8,
    marginBottom: 8,
  },
  error: {
    color: "red",
    marginBottom: 8,
  },
  footer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
  },
  link: {
    color: "#0066cc",
    textDecorationLine: "underline",
  },
});
