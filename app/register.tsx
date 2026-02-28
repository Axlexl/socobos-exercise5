import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, StyleSheet, TextInput } from "react-native";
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

  useEffect(() => {
    if (auth.user) {
      // already registered/logged in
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
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Register</ThemedText>
      {registerError && (
        <ThemedText style={styles.error}>{registerError}</ThemedText>
      )}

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

      <Controller
        control={control}
        name="confirmPassword"
        rules={{
          required: "Please confirm your password",
          validate: (val) => val === passwordValue || "Passwords must match",
        }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Confirm Password"
            placeholderTextColor={placeholderColor}
            secureTextEntry
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.confirmPassword && (
        <ThemedText style={styles.error}>
          {errors.confirmPassword.message}
        </ThemedText>
      )}

      <Button title="Register" onPress={handleSubmit(onSubmit)} />
      <ThemedView style={styles.footer}>
        <ThemedText>Already have an account?</ThemedText>
        <ThemedText style={styles.link} onPress={() => router.push("/login")}>
          Log in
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
