import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useThemeColor } from "@/hooks/use-theme-color";
import { useRouter } from "expo-router";
import React, { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { Button, StyleSheet, TextInput } from "react-native";
import { useAuth } from "./_auth";

interface SetupForm {
  profilePhoto: string;
  firstName: string;
  lastName: string;
  homepageRedirect: string;
}

export default function SetupAccountScreen() {
  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SetupForm>();
  const router = useRouter();
  const auth = useAuth();

  useEffect(() => {
    if (!auth.user) {
      // no one logged in, go to register
      router.replace("/register");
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

  const onSubmit = (data: SetupForm) => {
    auth.updateProfile(data);
    const redirectTo = data.homepageRedirect?.trim() || "/";
    // allow dynamic redirect safely
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    router.replace(redirectTo);
  };

  if (!auth.user) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Account Setup</ThemedText>

      <Controller
        control={control}
        name="profilePhoto"
        rules={{ required: "Profile photo URL is required" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Profile Photo URL"
            placeholderTextColor={placeholderColor}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.profilePhoto && (
        <ThemedText style={styles.error}>
          {errors.profilePhoto.message}
        </ThemedText>
      )}

      <Controller
        control={control}
        name="firstName"
        rules={{ required: "First name is required" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="First Name"
            placeholderTextColor={placeholderColor}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.firstName && (
        <ThemedText style={styles.error}>{errors.firstName.message}</ThemedText>
      )}

      <Controller
        control={control}
        name="lastName"
        rules={{ required: "Last name is required" }}
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Last Name"
            placeholderTextColor={placeholderColor}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />
      {errors.lastName && (
        <ThemedText style={styles.error}>{errors.lastName.message}</ThemedText>
      )}

      <Controller
        control={control}
        name="homepageRedirect"
        render={({ field: { onChange, onBlur, value } }) => (
          <TextInput
            style={[
              styles.input,
              { color: inputColor, backgroundColor: inputBgColor },
            ]}
            placeholder="Homepage Redirect (optional)"
            placeholderTextColor={placeholderColor}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
          />
        )}
      />

      <Button title="Complete Setup" onPress={handleSubmit(onSubmit)} />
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
});
